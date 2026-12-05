import { createContext, useCallback, useEffect, useState } from "react";
import axios from "axios";
import useUser from "../Hooks/useUser";
import { getProducts } from "../services/catalogApi";

export const CartContext = createContext();

const API = "https://koly-server-umber.vercel.app";

const getAuthConfig = () => {
  const token =
    localStorage.getItem("access-token") ||
    localStorage.getItem("token");

  const config = {
    withCredentials: true,
    headers: {},
  };

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};

const getGuestCart = () => {
  try {
    const data = localStorage.getItem("guest_cart");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const setGuestCartStorage = (items) => {
  try {
    localStorage.setItem("guest_cart", JSON.stringify(items));
  } catch (err) {
    console.error("Set guest cart error", err);
  }
};

const getUserCartCache = () => {
  try {
    const data = localStorage.getItem("user_cart_cache");
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

const setUserCartCache = (items) => {
  try {
    localStorage.setItem("user_cart_cache", JSON.stringify(items));
  } catch (err) {
    console.error("Set user cart cache error", err);
  }
};

const getInitialCart = () => {
  try {
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");
    if (token) {
      const userCached = getUserCartCache();
      if (userCached) return userCached;
    }
    return getGuestCart();
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const { user } = useUser();
  const [cartItems, setCartItems] = useState(getInitialCart);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");

    if (!token && !user) {
      localStorage.removeItem("user_cart_cache");

      const guestItems = getGuestCart();

      if (guestItems.length === 0) {
        setCartItems([]);
        return;
      }

      // Guest carts keep their own product snapshot, so drop entries whose
      // product no longer exists in the catalogue.
      try {
        const products = await getProducts();
        const liveIds = new Set(
          (products || []).map((product) => String(product._id))
        );

        if (liveIds.size > 0) {
          const validItems = guestItems.filter((item) =>
            liveIds.has(String(item.productId))
          );

          if (validItems.length !== guestItems.length) {
            setGuestCartStorage(validItems);
          }

          setCartItems(validItems);
          return;
        }
      } catch (error) {
        console.error("Guest cart validation error", error);
      }

      setCartItems(guestItems);
      return;
    }

    try {
      setLoading(true);

      const guestItems = getGuestCart();
      if (guestItems.length > 0 && (token || user)) {
        for (const item of guestItems) {
          try {
            await axios.post(
              `${API}/cart`,
              {
                productId: String(item.productId),
                quantity: Number(item.quantity) || 1,
                color: item.color || "",
                size: item.size || "",
              },
              getAuthConfig()
            );
          } catch {
            // ignore sync errors
          }
        }
        localStorage.removeItem("guest_cart");
      }

      const response = await axios.get(`${API}/cart`, getAuthConfig());

      if (response.data.success) {
        const items = response.data.items || [];
        setCartItems(items);
        setUserCartCache(items);
      } else {
        setCartItems([]);
        setUserCartCache([]);
      }
    } catch (error) {
      console.error("Cart Fetch Error:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("user_cart_cache");
        setCartItems(getGuestCart());
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  useEffect(() => {
    const handleCartChange = () => {
      fetchCart();
    };

    window.addEventListener("cartChanged", handleCartChange);

    return () => {
      window.removeEventListener("cartChanged", handleCartChange);
    };
  }, [fetchCart]);

  const isInCart = (productId) => {
    if (!productId) {
      return false;
    }

    return cartItems.some(
      (item) => String(item.productId) === String(productId)
    );
  };

  const addToCart = async ({
    productId,
    quantity = 1,
    color = "",
    size = "",
    product = null,
  }) => {
    const pIdStr = String(productId);
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");

    if (!user && !token) {
      const current = getGuestCart();
      let productDetails = product;

      if (!productDetails) {
        const existing = current.find((item) => String(item.productId) === pIdStr);
        if (existing?.product) {
          productDetails = existing.product;
        } else {
          try {
            const res = await axios.get(`${API}/products/${pIdStr}`);
            productDetails = res.data?.product || null;
          } catch (e) {
            console.error("Fetch guest product details error", e);
          }
        }
      }

      const existingIndex = current.findIndex(
        (item) => String(item.productId) === pIdStr
      );

      let updated = [];
      if (existingIndex > -1) {
        updated = current.map((item, idx) => {
          if (idx === existingIndex) {
            return {
              ...item,
              quantity: item.quantity + quantity,
              color: color || item.color,
              size: size || item.size,
              product: productDetails || item.product,
            };
          }
          return item;
        });
      } else {
        updated = [
          ...current,
          {
            productId: pIdStr,
            quantity: Number(quantity) || 1,
            color,
            size,
            product: productDetails,
          },
        ];
      }

      setGuestCartStorage(updated);
      setCartItems(updated);
      return { success: true, items: updated };
    }

    const response = await axios.post(
      `${API}/cart`,
      {
        productId: pIdStr,
        quantity,
        color,
        size,
      },
      getAuthConfig()
    );

    if (response.data.success) {
      if (Array.isArray(response.data.items)) {
        setCartItems(response.data.items);
        setUserCartCache(response.data.items);
      } else {
        await fetchCart();
      }
    }

    return response.data;
  };

  const updateCartQuantity = async (productId, quantity) => {
    const pIdStr = String(productId);
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");

    if (!user && !token) {
      const current = getGuestCart();
      let updated = [];

      if (Number(quantity) <= 0) {
        updated = current.filter((item) => String(item.productId) !== pIdStr);
      } else {
        updated = current.map((item) =>
          String(item.productId) === pIdStr
            ? { ...item, quantity: Number(quantity) }
            : item
        );
      }

      setGuestCartStorage(updated);
      setCartItems(updated);
      return { success: true, quantity };
    }

    const response = await axios.patch(
      `${API}/cart/${productId}`,
      { quantity },
      getAuthConfig()
    );

    if (response.data.success) {
      setCartItems((prev) => {
        const updated =
          Number(quantity) <= 0
            ? prev.filter((item) => String(item.productId) !== pIdStr)
            : prev.map((item) =>
                String(item.productId) === pIdStr
                  ? { ...item, quantity: response.data.quantity || quantity }
                  : item
              );
        setUserCartCache(updated);
        return updated;
      });
    }

    return response.data;
  };

  const updateCartOptions = async (productId, options) => {
    const pIdStr = String(productId);
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");

    if (!user && !token) {
      const current = getGuestCart();
      const updated = current.map((item) =>
        String(item.productId) === pIdStr
          ? { ...item, ...options }
          : item
      );

      setGuestCartStorage(updated);
      setCartItems(updated);
      return { success: true };
    }

    const response = await axios.patch(
      `${API}/cart/${productId}`,
      options,
      getAuthConfig()
    );

    if (response.data.success) {
      setCartItems((prev) => {
        const updated = prev.map((item) =>
          String(item.productId) === pIdStr
            ? { ...item, ...options }
            : item
        );
        setUserCartCache(updated);
        return updated;
      });
    }

    return response.data;
  };

  const removeFromCart = async (productId) => {
    const pIdStr = String(productId);
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");

    if (!user && !token) {
      const current = getGuestCart();
      const updated = current.filter(
        (item) => String(item.productId) !== pIdStr
      );

      setGuestCartStorage(updated);
      setCartItems(updated);
      return { success: true };
    }

    const response = await axios.delete(
      `${API}/cart/${productId}`,
      getAuthConfig()
    );

    if (response.data.success) {
      setCartItems((prev) => {
        const updated = prev.filter(
          (item) => String(item.productId) !== pIdStr
        );
        setUserCartCache(updated);
        return updated;
      });
    }

    return response.data;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount: cartItems.length,
        loading,
        isInCart,
        addToCart,
        updateCartQuantity,
        updateCartOptions,
        removeFromCart,
        refetchCart: fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

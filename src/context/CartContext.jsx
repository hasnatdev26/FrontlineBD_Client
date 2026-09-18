import { createContext, useCallback, useEffect, useState } from "react";
import axios from "axios";
import useUser from "../Hooks/useUser";

export const CartContext = createContext();

const API = "https://api.kolystore.com";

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

export const CartProvider = ({ children }) => {
  const { user } = useUser();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCartItems(getGuestCart());
      return;
    }

    try {
      setLoading(true);

      const guestItems = getGuestCart();
      if (guestItems.length > 0) {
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
        setCartItems(response.data.items || []);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      console.error("Cart Fetch Error:", error);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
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

    if (!user) {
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
      } else {
        await fetchCart();
      }
    }

    return response.data;
  };

  const updateCartQuantity = async (productId, quantity) => {
    const pIdStr = String(productId);

    if (!user) {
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
      if (Number(quantity) <= 0) {
        setCartItems((prev) =>
          prev.filter((item) => String(item.productId) !== pIdStr)
        );
      } else {
        setCartItems((prev) =>
          prev.map((item) =>
            String(item.productId) === pIdStr
              ? { ...item, quantity: response.data.quantity || quantity }
              : item
          )
        );
      }
    }

    return response.data;
  };

  const updateCartOptions = async (productId, options) => {
    const pIdStr = String(productId);

    if (!user) {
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
      setCartItems((prev) =>
        prev.map((item) =>
          String(item.productId) === pIdStr
            ? { ...item, ...options }
            : item
        )
      );
    }

    return response.data;
  };

  const removeFromCart = async (productId) => {
    const pIdStr = String(productId);

    if (!user) {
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
      setCartItems((prev) =>
        prev.filter((item) => String(item.productId) !== pIdStr)
      );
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

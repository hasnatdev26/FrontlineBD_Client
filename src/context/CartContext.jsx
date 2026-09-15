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

export const CartProvider = ({ children }) => {
  const { user } = useUser();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCartItems([]);
      return;
    }

    try {
      setLoading(true);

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
      (item) => item.productId === String(productId)
    );
  };

  const addToCart = async ({
    productId,
    quantity = 1,
    color = "",
    size = "",
  }) => {
    const response = await axios.post(
      `${API}/cart`,
      {
        productId: String(productId),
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
    const response = await axios.patch(
      `${API}/cart/${productId}`,
      { quantity },
      getAuthConfig()
    );

    if (response.data.success) {
      if (Number(quantity) <= 0) {
        setCartItems((prev) =>
          prev.filter((item) => item.productId !== String(productId))
        );
      } else {
        setCartItems((prev) =>
          prev.map((item) =>
            item.productId === String(productId)
              ? { ...item, quantity: response.data.quantity || quantity }
              : item
          )
        );
      }
    }

    return response.data;
  };

  const updateCartOptions = async (productId, options) => {
    const response = await axios.patch(
      `${API}/cart/${productId}`,
      options,
      getAuthConfig()
    );

    if (response.data.success) {
      setCartItems((prev) =>
        prev.map((item) =>
          item.productId === String(productId)
            ? { ...item, ...options }
            : item
        )
      );
    }

    return response.data;
  };

  const removeFromCart = async (productId) => {
    const response = await axios.delete(
      `${API}/cart/${productId}`,
      getAuthConfig()
    );

    if (response.data.success) {
      setCartItems((prev) =>
        prev.filter((item) => item.productId !== String(productId))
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

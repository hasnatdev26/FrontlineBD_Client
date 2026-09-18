import { createContext, useCallback, useEffect, useState } from "react";
import axios from "axios";
import useUser from "../Hooks/useUser";

export const WishlistContext = createContext();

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

const getGuestWishlist = () => {
  try {
    const data = localStorage.getItem("guest_wishlist");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const setGuestWishlistStorage = (items) => {
  try {
    localStorage.setItem("guest_wishlist", JSON.stringify(items));
  } catch (err) {
    console.error("Set guest wishlist error", err);
  }
};

export const WishlistProvider = ({ children }) => {
  const { user } = useUser();
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setWishlistIds(getGuestWishlist());
      return;
    }

    try {
      setLoading(true);

      const guestItems = getGuestWishlist();
      if (guestItems.length > 0) {
        for (const pid of guestItems) {
          try {
            await axios.post(
              `${API}/wishlist`,
              { productId: String(pid) },
              getAuthConfig()
            );
          } catch {
            // ignore sync errors
          }
        }
        localStorage.removeItem("guest_wishlist");
      }

      const response = await axios.get(`${API}/wishlist`, getAuthConfig());

      if (response.data.success) {
        setWishlistIds(response.data.productIds || []);
      } else {
        setWishlistIds([]);
      }
    } catch (error) {
      console.error("Wishlist Fetch Error:", error);
      setWishlistIds([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const isWished = (productId) => {
    if (!productId) {
      return false;
    }

    return wishlistIds.includes(String(productId));
  };

  const addToWishlist = async (productId) => {
    const id = String(productId);

    if (!user) {
      const current = getGuestWishlist();
      if (!current.includes(id)) {
        const updated = [...current, id];
        setGuestWishlistStorage(updated);
        setWishlistIds(updated);
      }
      return { success: true };
    }

    const response = await axios.post(
      `${API}/wishlist`,
      { productId: id },
      getAuthConfig()
    );

    if (response.data.success) {
      setWishlistIds((prev) => {
        if (prev.includes(id)) {
          return prev;
        }

        return [...prev, id];
      });
    }

    return response.data;
  };

  const removeFromWishlist = async (productId) => {
    const id = String(productId);

    if (!user) {
      const current = getGuestWishlist();
      const updated = current.filter((item) => item !== id);
      setGuestWishlistStorage(updated);
      setWishlistIds(updated);
      return { success: true };
    }

    const response = await axios.delete(
      `${API}/wishlist/${productId}`,
      getAuthConfig()
    );

    if (response.data.success) {
      setWishlistIds((prev) =>
        prev.filter((item) => item !== id)
      );
    }

    return response.data;
  };

  const toggleWishlist = async (productId) => {
    if (isWished(productId)) {
      return removeFromWishlist(productId);
    }

    return addToWishlist(productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistCount: wishlistIds.length,
        loading,
        isWished,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        refetchWishlist: fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

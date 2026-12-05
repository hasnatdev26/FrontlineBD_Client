import { createContext, useCallback, useEffect, useState } from "react";
import axios from "axios";
import useUser from "../Hooks/useUser";
import { getProducts } from "../services/catalogApi";

export const WishlistContext = createContext();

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

const getUserWishlistCache = () => {
  try {
    const data = localStorage.getItem("user_wishlist_cache");
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

const setUserWishlistCache = (items) => {
  try {
    localStorage.setItem("user_wishlist_cache", JSON.stringify(items));
  } catch (err) {
    console.error("Set user wishlist cache error", err);
  }
};

const getInitialWishlist = () => {
  try {
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");
    if (token) {
      const userCached = getUserWishlistCache();
      if (userCached) return userCached;
    }
    return getGuestWishlist();
  } catch {
    return [];
  }
};

export const WishlistProvider = ({ children }) => {
  const { user } = useUser();
  const [wishlistIds, setWishlistIds] = useState(getInitialWishlist);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");

    if (!token && !user) {
      localStorage.removeItem("user_wishlist_cache");

      const guestItems = getGuestWishlist();

      if (guestItems.length === 0) {
        setWishlistIds([]);
        return;
      }

      // Drop wished products that were deleted from the catalogue since they
      // were saved.
      try {
        const products = await getProducts();
        const liveIds = new Set(
          (products || []).map((product) => String(product._id))
        );

        if (liveIds.size > 0) {
          const validIds = guestItems.filter((id) =>
            liveIds.has(String(id))
          );

          if (validIds.length !== guestItems.length) {
            setGuestWishlistStorage(validIds);
          }

          setWishlistIds(validIds);
          return;
        }
      } catch (error) {
        console.error("Guest wishlist validation error", error);
      }

      setWishlistIds(guestItems);
      return;
    }

    try {
      setLoading(true);

      const guestItems = getGuestWishlist();
      if (guestItems.length > 0 && (token || user)) {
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
        const ids = response.data.productIds || [];
        setWishlistIds(ids);
        setUserWishlistCache(ids);
      } else {
        setWishlistIds([]);
        setUserWishlistCache([]);
      }
    } catch (error) {
      console.error("Wishlist Fetch Error:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("user_wishlist_cache");
        setWishlistIds(getGuestWishlist());
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  useEffect(() => {
    const handleWishlistChange = () => {
      fetchWishlist();
    };

    window.addEventListener("wishlistChanged", handleWishlistChange);

    return () => {
      window.removeEventListener("wishlistChanged", handleWishlistChange);
    };
  }, [fetchWishlist]);

  const isWished = (productId) => {
    if (!productId) {
      return false;
    }

    return wishlistIds.includes(String(productId));
  };

  const addToWishlist = async (productId) => {
    const id = String(productId);
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");

    if (!user && !token) {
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

        const updated = [...prev, id];
        setUserWishlistCache(updated);
        return updated;
      });
    }

    return response.data;
  };

  const removeFromWishlist = async (productId) => {
    const id = String(productId);
    const token =
      localStorage.getItem("access-token") ||
      localStorage.getItem("token");

    if (!user && !token) {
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
      setWishlistIds((prev) => {
        const updated = prev.filter((item) => item !== id);
        setUserWishlistCache(updated);
        return updated;
      });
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

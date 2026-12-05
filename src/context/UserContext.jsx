import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const getInitialUser = () => {
    try {
      const token =
        typeof window !== "undefined" &&
        (localStorage.getItem("access-token") || localStorage.getItem("token"));
      const cachedUser =
        typeof window !== "undefined" &&
        localStorage.getItem("user_data_cache");
      if (token && cachedUser) {
        return JSON.parse(cachedUser);
      }
    } catch (error) {
      console.error("User cache read error:", error);
    }
    return null;
  };

  const [user, setUserState] = useState(getInitialUser);
  const [loading, setLoading] = useState(() => {
    const token =
      typeof window !== "undefined" &&
      (localStorage.getItem("access-token") || localStorage.getItem("token"));
    const cachedUser =
      typeof window !== "undefined" &&
      localStorage.getItem("user_data_cache");
    return Boolean(token && !cachedUser);
  });

  const setUser = (userData) => {
    setUserState(userData);
    try {
      if (userData) {
        localStorage.setItem("user_data_cache", JSON.stringify(userData));
      } else {
        localStorage.removeItem("user_data_cache");
      }
    } catch (error) {
      console.error("User cache write error:", error);
    }
  };

  // Some protected requests (notably dashboard requests) only specify
  // `withCredentials`. Attach the bearer token centrally so every Axios call
  // has a dependable auth fallback if the browser does not send the cookie.
  useEffect(() => {
    const interceptorId = axios.interceptors.request.use((config) => {
      const token =
        localStorage.getItem("access-token") || localStorage.getItem("token");

      if (token && !config.headers?.Authorization) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    });

    return () => axios.interceptors.request.eject(interceptorId);
  }, []);

  // =====================================================
  // FETCH CURRENT USER
  // =====================================================

  const fetchUser = async () => {
    try {
      const token =
        localStorage.getItem("access-token") ||
        localStorage.getItem("token");

      // If user is not logged in (no token), set user to null without triggering a 401 console error
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      if (!user) {
        setLoading(true);
      }

      const config = {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const response = await axios.get(
        "https://koly-server-umber.vercel.app/profile",
        config
      );

      if (response.data?.success) {
        setUser(response.data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      if ([401, 403].includes(error.response?.status)) {
        // Invalid, expired, blocked, or non-admin token: clear localStorage.
        localStorage.removeItem("access-token");
        localStorage.removeItem("token");
        localStorage.removeItem("user_data_cache");
      } else {
        console.error("User Fetch Error:", error);
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const logout = async () => {
    try {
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

      await axios.get(
        "https://koly-server-umber.vercel.app/logout",
        config
      );
    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      localStorage.removeItem("access-token");
      localStorage.removeItem("token");
      localStorage.removeItem("user_data_cache");
      localStorage.removeItem("user_cart_cache");
      localStorage.removeItem("user_wishlist_cache");
      setUser(null);
    }
    return true;
  };

  // =====================================================
  // CHECK USER ON PAGE LOAD
  // =====================================================

  useEffect(() => {
    fetchUser();
  }, []);

  // =====================================================
  // PROVIDER
  // =====================================================

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        setUser,
        refetchUser: fetchUser,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // =====================================================
  // FETCH CURRENT USER
  // =====================================================

  const fetchUser = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/profile",
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        setUser(response.data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("User Fetch Error:", error);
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
      await axios.get(
        "http://localhost:5000/logout",
        {
          withCredentials: true,
        }
      );

      // Remove user from global state
      setUser(null);

      return true;
    } catch (error) {
      console.error("Logout Error:", error);

      return false;
    }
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
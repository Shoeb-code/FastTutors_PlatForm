import {createContext,useContext,useEffect,useState,} from "react";

import toast from "react-hot-toast";

import {getCurrentUserApi,loginUserApi,logoutApi,registerUserApi,resendOtpApi,verifyUserOtp,} from "../modules/auth/api/authApi.js";

import {getCurrentParent,} from "../modules/parent/services/parentApi.js";
import { setCurrentCartUser } from "../shared/utils/cartManager.js";

const AuthContext =createContext();

export const AuthProvider =({children,}) => {

  /* STATE */
  const [user,setUser,] = useState(null);
  const [authChecking, setAuthChecking] = useState(
    () => typeof window !== "undefined" && localStorage.getItem("isLoggedIn") === "true"
  );
  const [loading,setLoading,] = useState(false);
  const [isAuthenticated,setIsAuthenticated,] = useState(false);

  
  const registerUser =async (formData) => {
      try {
        setLoading(true);
        return await registerUserApi(formData);
      } catch (error) {
        throw (error.response?.data ||error.message );
      } finally {
        setAuthChecking(false);
      }
    };

  /* VERIFY OTP */
  const verifyOtp = async (otpData) => {
    try {
      setLoading(true);
      const response = await verifyUserOtp(otpData);
      const verifiedUser = response?.user || response?.data?.user;

      if (!response?.success || !verifiedUser) {
        throw new Error(response?.message || "OTP verification failed");
      }

      setUser(verifiedUser);
      setIsAuthenticated(true);
      localStorage.setItem("isLoggedIn", "true");
      return response;
    } catch (error) {
      const isTimeout = error?.code === "ECONNABORTED";
      const isNetworkError = !error?.response && error?.request;
      const msg = isTimeout
        ? "Verification request timed out. Please try again."
        : isNetworkError
        ? "Network error. Please check your connection and try again."
        : error?.response?.data?.message || error?.message || "OTP verification failed";
      toast.error(msg);
      throw new Error(msg, { cause: error });
    } finally {
      setLoading(false);
    }
  };

  /* LOGIN TUTOR */
  const loginUser = async (loginData) => {
    try {
      setLoading(true);
      const response = await loginUserApi(loginData);
      setUser(response.user);
      setIsAuthenticated(true);
      localStorage.setItem("isLoggedIn", "true");

      toast.success(response.message || "Login successful");

      return {
        success: true,
        data: response,
      };
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      toast.error(message);

      return {
        success: false,
        message,
      };
    } finally {
      setLoading(false);
    }
  };

  /* LOGIN PARENT */
  const loginParent = (parent) => {
    setUser(parent);
    setIsAuthenticated(true);
    localStorage.setItem("isLoggedIn", "true");
    setCurrentCartUser(parent?._id || parent?.id);
  };

  /* RESEND OTP */
  const resendOtp = async (email) => {
    try {
      setLoading(true);
      return await resendOtpApi(email);
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP failed");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /* LOGOUT */
  const logoutUser = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.log(error);
    } finally {
      localStorage.removeItem("isLoggedIn");
      setUser(null);
      setIsAuthenticated(false);
      setCurrentCartUser(null);
    }
  };

  /* RESTORE SESSION */
  useEffect(() => {
    const restoreUser = async () => {
      const hasSession = localStorage.getItem("isLoggedIn") === "true";
      if (!hasSession) {
        setUser(null);
        setIsAuthenticated(false);
        setAuthChecking(false);
        setCurrentCartUser(null);
        return;
      }

      try {
        /* TRY TUTOR */
        try {
          const tutor = await getCurrentUserApi();
          if (tutor?.user) {
            setUser(tutor.user);
            setIsAuthenticated(true);
            setCurrentCartUser(null);
            return;
          }
        } catch {
          // Tutor auth failed
        }

        /* TRY PARENT */
        try {
          const parent = await getCurrentParent();
          if (parent?.parent) {
            setUser(parent.parent);
            setIsAuthenticated(true);
            setCurrentCartUser(parent.parent._id || parent.parent.id);
            return;
          }
        } catch {
          // Parent auth failed
        }

        /* NO VALID USER - SESSION EXPIRED */
        localStorage.removeItem("isLoggedIn");
        setUser(null);
        setIsAuthenticated(false);
        setCurrentCartUser(null);
      } catch {
        localStorage.removeItem("isLoggedIn");
        setUser(null);
        setIsAuthenticated(false);
        setCurrentCartUser(null);
      } finally {
        setAuthChecking(false);
      }
    };

    restoreUser();
  }, []);

  /* UPDATE FASTCOINS IN STATE */
  const updateFastCoins = (coins) => {
    setUser((prev) => (prev ? { ...prev, fastCoins: Number(coins) } : prev));
  };

  /* REFRESH USER DATA */
  const refreshUser = async () => {
    try {
      const tutor = await getCurrentUserApi();
      if (tutor?.user) {
        setUser(tutor.user);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Failed to refresh user:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authChecking,
        loading,
        isAuthenticated,

        registerUser,
        verifyOtp,
        loginUser,
        setUser,
        updateFastCoins,
        refreshUser,
        loginParent,
        resendOtp,
        logoutUser,
      }}
    >
      {
        children
      }
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
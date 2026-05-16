// src/context/AuthContext.jsx

import {createContext,useContext,useEffect,useState,} from "react";
import toast from "react-hot-toast";
import {loginUserApi,registerUserApi,resendOtpApi,verifyUserOtp,} from "../modules/auth/api/authApi.js";
  
  const AuthContext = createContext();
  
  export const AuthProvider = ({ children }) => {
  
    /* ---------------- STATE ---------------- */
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    /* ---------------- REGISTER ---------------- */
  
    const registerUser = async (formData) => {
      try {
        setLoading(true);
        const response = await registerUserApi(formData);
        return response;
      } catch (error) {
        throw (
          error.response?.data ||
          error.message
        );
  
      } finally {
        setLoading(false);
      }
    };
  
    /* ---------------- VERIFY OTP ---------------- */
  
    const verifyOtp = async (otpData) => {
      try {
        setLoading(true);
        const response = await verifyUserOtp(otpData);
        const userData = response.data.user;
        const accessToken = response.data.accessToken;
        /* ---------------- SAVE USER ---------------- */
  
        setUser(userData);
  
        setIsAuthenticated(true);
  
        /* ---------------- SAVE TOKEN ---------------- */
  
        localStorage.setItem("accessToken",accessToken);
        return response;
      } catch (error) {
        toast.error(error);
      } finally {
        setLoading(false);
      }
    };
  
    /* ---------------- LOGIN ---------------- */
  
    const loginUser = async (loginData) => {
      try {
        setLoading(true);
        const response = await loginUserApi(loginData);
        const userData = response.data.user;
        const accessToken = response.data.accessToken;
     
        /* ---------------- SAVE USER ---------------- */
        setUser(userData);
        setIsAuthenticated(true);
        /* ---------------- SAVE TOKEN ---------------- */
        localStorage.setItem("accessToken",accessToken);
        toast.success(response.message  || "Login successful");
        return {
          success:true,
          data:response.data,
          message:response.message,
        };
      } catch (error) {
        const errorMessage =error.response?.data?.message ||error.message ||"Login failed";

        toast.error(errorMessage);
        return {
          success: false,
          message: errorMessage,
        };
      } finally {
        setLoading(false);
      }
    };
  
    /* ---------------- RESEND OTP ---------------- */
  
    const resendOtp = async (email) => {
      try {
        setLoading(true);
  
        const response = await resendOtpApi(email);
  
        return response;
  
      } catch (error) {
        toast.error(
          error.response?.data
            ?.message ||
          error.message ||
          "otp failed"
        );
  
      } finally {
        setLoading(false);
      }
    };
  
    /* ---------------- LOGOUT ---------------- */
  
    const logoutUser = () => {
      localStorage.removeItem("accessToken");
      setUser(null);
      setIsAuthenticated(false);
    };
  
    /* ---------------- CHECK AUTH ---------------- */
  
    useEffect(() => {
  
      const token =
        localStorage.getItem("accessToken");
  
      if (token) {
        setIsAuthenticated(true);
      }
  
    }, []);
  
    return (
      <AuthContext.Provider
        value={{
          user,
          loading,
          isAuthenticated,
  
          registerUser,
          verifyOtp,
          loginUser,
          resendOtp,
          logoutUser,
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  };
  
  /* ---------------- CUSTOM HOOK ---------------- */
  
  export const useAuth = () => {
    return useContext(AuthContext);
  };

import api from "../../../services/api.js";

// register
export const registerUserApi=async (formData) => {
    console.log("register data",{formData});
    const res= await api.post('/auth/register',formData);
    
    return res.data;
}

// verifyOtp

export const verifyUserOtp = async (data)=>{
    const res= await api.post("/auth/verify-otp",data);
    return res.data;
}

// login 
export const loginUserApi = async (data) => {
    const response = await api.post("/auth/login",data);
    return response.data;
  };

  export const forgotPasswordApi =async (payload) => {
    const response =await api.post("/auth/forgot-password",payload);
    return response.data;
  };

  export const verifyForgotOtpApi =async (payload) => {
    const response = await api.post("/auth/verify-forgot-otp",payload);
    return response.data;
  };

  export const resetPasswordApi = async (payload) => {
    const response = await api.post("/auth/reset-password",payload);
    return response.data;
  };
  
  export const resendOtpApi = async (email) => {
    const response = await api.post("/auth/resend-otp",{ email });
  
    return response.data;
  };

  export const getCurrentUserApi =async () => {
       const response = await api.get("/auth/me");
       return response.data;
};

// refreshtoken
  export const refreshTokenApi =  async (refreshToken) => {
    const response = await api.post("/auth/refresh-token", {refreshToken,}
      );
    return response.data;
  };

  export const logoutApi = async () => {
    const response = await api.post("/auth/logout");
    return response.data;
};
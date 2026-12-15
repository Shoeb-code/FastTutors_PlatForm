// src/services/interceptors.js

import api from "./api";
import { refreshTokenApi,} from "../modules/auth/api/authApi";

/* REQUEST INTERCEPTOR */
api.interceptors.request.use( (config) => {
    return config;
  },

  (error) => Promise.reject(error)
);

/* RESPONSE INTERCEPTOR */
api.interceptors.response.use((response) =>response,async (error) => {
    /* NETWORK ERROR */
    if (!error.response) {
      return Promise.reject(error);
    }

    const originalRequest = error.config;
    const isUnauthorized = error.response?.status === 401;

    const reqUrl = originalRequest?.url || "";
    const isPublicAuthAction =
      reqUrl.includes("/auth/refresh-token") ||
      reqUrl.includes("/auth/login") ||
      reqUrl.includes("/auth/register") ||
      reqUrl.includes("/auth/verify-otp") ||
      reqUrl.includes("/auth/resend-otp") ||
      reqUrl.includes("/auth/forgot-password") ||
      reqUrl.includes("/auth/verify-forgot-otp") ||
      reqUrl.includes("/auth/reset-password");

    /* PREVENT LOOP & PRESERVE CREDENTIAL/OTP ERRORS */
    if (isUnauthorized && originalRequest && !originalRequest._retry && !isPublicAuthAction) {
      originalRequest._retry = true;
      try {
        /* REFRESH TOKEN */
        await refreshTokenApi();

        /* RETRY ORIGINAL REQUEST */
        return api(originalRequest);
      } catch (refreshError) {
        /* SESSION EXPIRED */
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
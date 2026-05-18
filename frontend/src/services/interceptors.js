// src/services/interceptors.js

import api from "./api";

import { refreshTokenApi,} from "../modules/auth/api/authApi";

/* REQUEST INTERCEPTOR */
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
  config.headers.Authorization =`Bearer ${token}`; }
    return config;
  }, (error) =>Promise.reject(error)
);

/* RESPONSE INTERCEPTOR */
api.interceptors.response.use((response) =>response, async (error) => {
  const originalRequest =error.config;

    const isUnauthorized = error.response ?.status === 401;
    const isRefreshRoute =originalRequest.url?.includes("/auth/refresh-token");

    if ( isUnauthorized && !originalRequest._retry && !isRefreshRoute) {
      originalRequest._retry = true;

      try {

        const response = await refreshTokenApi();
        const newAccessToken =response.data.data.accessToken;

        /* SAVE TOKEN */
        localStorage.setItem("accessToken", newAccessToken);

        /* RETRY REQUEST */
        originalRequest.headers.Authorization =`Bearer ${newAccessToken}`;

        return api(originalRequest);

      } catch ( refreshError) {

        /* LOGOUT */
        localStorage.removeItem("accessToken" );
        localStorage.removeItem("refreshToken" );
        window.location.href ="/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
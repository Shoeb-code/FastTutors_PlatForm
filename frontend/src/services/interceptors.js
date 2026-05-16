import axios from "axios";

import {refreshTokenApi,} from "../modules/auth/api/authApi";

const api = axios.create({baseURL:import.meta.env.VITE_API_URL,});

/* REQUEST */
api.interceptors.request.use(
  (config) => {const token =localStorage.getItem( "accessToken");

    if (token) {
      config.headers.Authorization =`Bearer ${token}`;
    }

    return config;
  }
);

/* RESPONSE */
api.interceptors.response.use((response) =>response,

  async (error) => {
    const originalRequest = error.config;

    // token expired
    if ( error.response?.status ===401 && !originalRequest._retry) {
      originalRequest._retry =true;

      try {
        const refreshToken =localStorage.getItem( "refreshToken" );
        const response = await refreshTokenApi( refreshToken );

        const newAccessToken =response.data.accessToken;

        // save new token
        localStorage.setItem("accessToken", newAccessToken );

        // retry request
        originalRequest.headers.Authorization =`Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (
        refreshError
      ) {
        // logout
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
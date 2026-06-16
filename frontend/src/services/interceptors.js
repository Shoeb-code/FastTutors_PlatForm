// src/services/interceptors.js

import api from "./api";
import {
  refreshTokenApi,
} from "../modules/auth/api/authApi";

/* REQUEST INTERCEPTOR */
api.interceptors.request.use(
  (config) => {
    return config;
  },

  (error) =>
    Promise.reject(error)
);

/* RESPONSE INTERCEPTOR */
api.interceptors.response.use(

  (response) =>
    response,

  async (error) => {

    /* NETWORK ERROR */
    if (
      !error.response
    ) {
      return Promise.reject(
        error
      );
    }

    const originalRequest =
      error.config;

    const isUnauthorized =
      error.response
      ?.status === 401;

    const isRefreshRoute =
      originalRequest
      ?.url
      ?.includes(
        "/auth/refresh-token"
      );

    /* PREVENT LOOP */
    if (
      isUnauthorized &&
      originalRequest &&
      !originalRequest
      ._retry &&
      !isRefreshRoute
    ) {

      originalRequest
        ._retry = true;

      try {

        /* REFRESH TOKEN */
        await refreshTokenApi();

        /* RETRY ORIGINAL REQUEST */
        return api(
          originalRequest
        );

      } catch (
        refreshError
      ) {

        /* SESSION EXPIRED */
        return Promise.reject(
          refreshError
        );
      }
    }

    return Promise.reject(
      error
    );
  }
);

export default api;
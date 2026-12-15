// src/services/api.js

import axios from "axios";

const apiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:8001").replace(
  /\/+$/,
  ""
);

const api = axios.create({
  baseURL: `${apiOrigin}/api`,
  withCredentials: true,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});

export default api;

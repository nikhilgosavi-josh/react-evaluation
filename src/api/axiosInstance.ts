import axios from "axios";
import { API_ENDPOINTS, API_CONFIG, AUTH_KEYS, UI_TEXT } from "../constants";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? API_ENDPOINTS.BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: API_CONFIG.TIMEOUT,
});

// Attach token from localStorage on every request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_KEYS.TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Unwrap axios error → plain Error with backend message
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ??
      error.message ??
      UI_TEXT.DEFAULT_ERROR;
    return Promise.reject(new Error(message));
  }
);

export default axiosInstance;

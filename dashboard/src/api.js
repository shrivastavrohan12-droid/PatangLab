import axios from "axios";
import { API_BASE_URL } from "./config";

const api = axios.create({ baseURL: API_BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("paper_trading_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = String(error.config?.url || "");
    const isAuthAttempt =
      requestUrl.includes("/auth/login") || requestUrl.includes("/auth/signup");
    if (error.response?.status === 401 && !isAuthAttempt) {
      localStorage.removeItem("paper_trading_token");
      window.dispatchEvent(new Event("paper-trading:unauthorized"));
    }
    return Promise.reject(error);
  }
);

export default api;

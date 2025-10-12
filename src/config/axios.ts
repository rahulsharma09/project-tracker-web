import axios, { AxiosRequestConfig } from "axios";
import Cookies from "universal-cookie";

const cookies = new Cookies();

// Detect if running on server
const isServer = typeof window === "undefined";

// Create Axios instance
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
});

// Request interceptor
api.interceptors.request.use(async (config: any) => {
  if (isServer) {
    const { cookies } = require("next/headers");
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;
    if (token) {
      config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
    }
  } else {
    const token = cookies.get("access_token");
    if (token) {
      config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
    }
  }

  return config;
});

// Response interceptor (optional)
api.interceptors.response.use(
  (res) => res,
  (error) => {
    console.log("error - ", error);
    if (error.response?.status == 401) {
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
    if (!isServer && error.response?.status === 401) {
      // Client: redirect to login if unauthorized
      window.location.href = "/login";
    }
    console.error("API Error:", error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export default api;

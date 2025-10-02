import axios, { AxiosRequestConfig } from "axios";

// Detect if running on server
const isServer = typeof window === "undefined";

// Create Axios instance
const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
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
    // ✅ Client-side: cookie is HttpOnly → don't manually fetch it
    // Browser attaches it automatically when withCredentials: true
    // So no need for localStorage here
  }

  return config;
});

// Response interceptor (optional)
api.interceptors.response.use(
  (res) => res,
  (error) => {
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

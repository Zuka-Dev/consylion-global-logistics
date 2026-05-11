import axios from "axios";

// Access the base URL from your .env (VITE_API_URL=http://localhost:5000/api)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("consylion_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Centralized Auth Service
export const authService = {
  register: (data: any) => api.post("/auth/register", data),
  
  verifyEmail: (email: string, otp: string) => 
    api.post("/auth/verify-email", { email, otp }),
    
  login: (data: any) => api.post("/auth/login", data),
};
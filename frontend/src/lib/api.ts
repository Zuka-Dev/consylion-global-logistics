import axios from "axios";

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
  forgotPassword: (email: string) =>
  api.post("/auth/forgot-password", { email }),

resetPassword: (email: string, otp: string, password: string) =>
  api.post("/auth/reset-password", { email, otp, password }),
};

// Dashboard / User related API calls

export const userService = {
  getProfile: () => api.get("/user"),
};

export const shipmentService = {
 create: (data: any) => api.post("/shipment", data),
  getMy: () => api.get("/shipment/my"),
  getAll: (params?: any) => api.get("/shipment", { params }),
  getByTracking: (trackingNumber: string) =>
    api.get(`/shipment/tracking/${trackingNumber}`),
  getById:(id: string) =>
    api.get(`/shipment/${id}`),
};

export const quoteService = {
  calculate: (data: any) => api.post("/quote/calculate", data),
};

export const geocodeService = {
  search: (query: string, countrySet?: string) =>
    api.get("/geocode/search", { params: { q: query, countrySet } }),
};

export const addressService = {
  create: (data: any) => api.post("/user/address", data),
  update: (id: string, data: any) =>
    api.patch(`/user/address/${id}`, data),
  get: (id: string) => api.get(`/user/address/${id}`),
  getAll: () => api.get("/user/address"),
};
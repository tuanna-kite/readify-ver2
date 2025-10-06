"use client";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore"

// ✅ Create an Axios instance for client-side API calls
const API_CLIENT = axios.create({
  baseURL: "/api", // Calls Next.js API Routes
  withCredentials: true, // ✅ Ensures cookies are sent automatically
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

API_CLIENT.interceptors.request.use(
  function (config) {
    // Do something before the request is sent
    // For example, add an authentication token to the headers
    const token = useAuthStore.getState().token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  function (error) {
    // Handle the error
    return Promise.reject(error);
  }
);

// ✅ Automatically handle errors
API_CLIENT.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    throw error;
  },
);

export default API_CLIENT;

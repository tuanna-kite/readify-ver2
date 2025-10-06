"use client";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore"

// ✅ Create an Axios instance for client-side API calls
const API_CLIENT = axios.create({
  baseURL: "/api", // Calls Next.js API Routes (proxy)
  withCredentials: true, // ✅ Ensures cookies are sent automatically
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

API_CLIENT.interceptors.request.use(
  function (config) {
    // No need to add token here as Next.js API routes will handle authentication
    // The server-side API routes will add the token from cookies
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

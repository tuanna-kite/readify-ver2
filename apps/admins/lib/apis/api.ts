"use server";

import axios from "axios";
import { cookies } from "next/headers";
import { BACKEND_CONFIG } from "@/lib/config/backend";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
};

const setTokens = async (accessToken: string, refreshToken: string) => {
  const cookieStore = await cookies();
  cookieStore.set("accessToken", accessToken, {
    ...COOKIE_OPTIONS,
    maxAge: 15 * 60, // 15 minutes
  });
  cookieStore.set("refreshToken", refreshToken, {
    ...COOKIE_OPTIONS,
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });
};

export async function getServerAxios() {
  const token = (await cookies()).get("accessToken")?.value;

  const API = axios.create({
    baseURL: BACKEND_CONFIG.BASE_URL,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    withCredentials: true,
    timeout: BACKEND_CONFIG.TIMEOUT,
  });

  API.interceptors.response.use(
    (response) => response.data,
    async (error) => {
      const originalRequest = error.config;
      
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
        const refreshToken = (await cookies()).get("refreshToken")?.value;
        
        if (!refreshToken) return Promise.reject(error);
        
        try {
          const { data } = await API.post("/auth/refresh-token", { refreshToken });
          await setTokens(data.accessToken, data.refreshToken);
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
          return API(originalRequest);
        } catch {
          return Promise.reject(error);
        }
      }
      
      console.error("Backend API Error:", error.response?.data || error.message);
      return Promise.reject(error);
    },
  );

  return API;
}

"use server";

import axios from "axios";
import { cookies } from "next/headers";
import { Env, EnvironmentType } from "@/config/environment";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: Env.NODE_ENV === EnvironmentType.production,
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

export async function getServerAxios(config?: {
  contentType?: 'text/html' | 'text/plain' | 'multipart/form-data' | 'application/json' | 'application/x-www-form-urlencoded' | 'application/octet-stream';
}
) {
  const token = (await cookies()).get("accessToken")?.value;

  const API = axios.create({
    baseURL: Env.NEST_API_BASE_URL,
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      contentType: config?.contentType ?? 'application/json',
    },
    withCredentials: true,
    timeout: 30000,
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

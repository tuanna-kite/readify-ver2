"use server";

import axios from "axios";
import { cookies } from "next/headers";
import { Env } from "@/config/environment";

export async function getServerAxios() {
  const token = (await cookies()).get("accessToken")?.value;

  const API = axios.create({
    baseURL: Env.NEST_API_BASE_URL,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    withCredentials: true,
    timeout: 30000,
  });

  API.interceptors.response.use(
    (response) => response.data,
    (error) => {
      console.error(
        "Backend API Error:",
        error.response?.data || error.message,
      );
      return Promise.reject(error);
    },
  );

  return API;
}

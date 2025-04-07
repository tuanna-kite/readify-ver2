import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import { cookies } from 'next/headers';
import { Env, EnvironmentType } from '@/config/environment';

export async function POST(data: Request) {
  try {
    const body = await data.json();
    const API = await getServerAxios();
    const res = await API.post(ApiRoutes.auth.verification, body);
    (await cookies()).set("accessToken", res.data.accessToken, {
      httpOnly: true,
      secure: Env.NODE_ENV === EnvironmentType.production,
      sameSite: "strict",
      maxAge: 15 * 60, // 15 minutes
    });

    (await cookies()).set("refreshToken", res.data.refreshToken, {
      httpOnly: true,
      secure: Env.NODE_ENV === EnvironmentType.production,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
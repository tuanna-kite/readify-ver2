import { getServerAxios } from "@/lib/apis/api";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { INextApiResponse } from "@/lib/apis/interfaces/api-response.interface";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { Env, EnvironmentType } from "@/config/environment";
import { ApiRoutes } from '@/lib/routes/ApiRoutes';

export async function POST(
  req: Request,
): Promise<NextResponse<INextApiResponse>> {
  try {
    const body = await req.json();
    // ✅ Send login request to backend (NestJS)
    const API = await getServerAxios();
    const res = await API.post(ApiRoutes.auth.signInGoogle, body);

    // console.log("res----", res)

    // ✅ Store tokens securely in HttpOnly cookies
    (await cookies()).set("accessToken", res.data.accessToken, {
      httpOnly: true,
      secure: Env?.NODE_ENV === EnvironmentType.production,
      sameSite: "strict",
      maxAge: 1 * 60, // 15 minutes
    });

    (await cookies()).set("refreshToken", res.data.refreshToken, {
      httpOnly: true,
      secure: Env?.NODE_ENV === EnvironmentType.production,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

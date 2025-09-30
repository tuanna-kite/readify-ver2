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
    const API = await getServerAxios();
    const res = await API.post(ApiRoutes.author.authors, body);
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

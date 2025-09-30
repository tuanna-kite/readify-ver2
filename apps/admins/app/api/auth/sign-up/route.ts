// Todo: Post Sign Up
import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function POST(data: Request) {
  try {
    const body = await data.json();
    const API = await getServerAxios();
    const res = await API.post(ApiRoutes.auth.signUp, body);
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    console.log("POST----", error);
    return handleApiError(error);
  }
}
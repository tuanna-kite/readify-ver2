import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";

export async function GET() {
  try {
    // ✅ Send login request to backend (NestJS)
    const API = await getServerAxios();
    const res = await API.get("/users/me");

    return handleSuccessResponse(
      {
        user: res.data,
      },
      "User retrieved successfully",
    );
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function POST(
  data: Request,
) {
  try {
    const body = await data.json();

    const API = await getServerAxios();
    const res = await API.post(ApiRoutes.products.favorite, body);

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
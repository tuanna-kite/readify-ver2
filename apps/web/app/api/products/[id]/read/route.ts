import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function GET(
  request: Request,
) {
  try {
    const paths = request.url.split("/");
    const id = paths[paths.length - 2];

    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.products.read(id));

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

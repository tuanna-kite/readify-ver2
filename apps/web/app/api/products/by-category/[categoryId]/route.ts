import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function GET(
  request: Request,
  params: { params: Promise<{ categoryId: string }> },
) {
  try {
    const { categoryId } = await params.params;

    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.products.productByCategory(categoryId));

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

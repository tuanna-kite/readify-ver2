import { getServerAxios } from "@/lib/apis/api";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";

export async function DELETE(
  req: Request,
  params: { params: Promise<{ productId: string }> },
) {
  try {
    const { productId } = await params.params;

    const API = await getServerAxios();
    const res = await API.delete(ApiRoutes.products.removeFavorite(productId));

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

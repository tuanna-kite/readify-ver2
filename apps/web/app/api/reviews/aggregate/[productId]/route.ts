import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

type Params = { productId: string };

export async function GET(
  request: Request,
  { params }: { params: Promise<Params> },
) {
  try {
    const { productId } = await params;
    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.reviews.reviewById(productId));

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

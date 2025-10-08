import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const paths = request.url.split("/");
    const id = paths[paths.length - 2];

    // const { searchParams } = new URL(request.url);
    // const queryParams = Object.fromEntries(searchParams.entries());
    
    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.products.checkBuyId(id!));
    
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
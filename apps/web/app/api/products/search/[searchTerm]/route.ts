import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ searchTerm: string }> },
) {
  try {
    const { searchTerm } = await params;

    if (!searchTerm) {
      return handleSuccessResponse(null);
    }
    console.log(request.url);
    const { searchParams } = new URL(request.url);
    const queryParams = Object.fromEntries(searchParams.entries());

    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.products.searchTerm(searchTerm));
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    console.log(error);
    return handleApiError(error);
  }
}

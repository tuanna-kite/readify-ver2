import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    
    if (!slug) {
      throw new Error('Slug is required');
    }

    const { searchParams } = new URL(request.url);
    const queryParams = Object.fromEntries(searchParams.entries());
    
    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.products.productBySlug(slug));
    
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const params = Object.fromEntries(searchParams.entries());

    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.products.favoritePaginate, {
      // params: {
      //   page: params.page || 1,
      //   limit: params.limit || 10,
      //   search: params.search || '',
      //   ...params
      // }
    });

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
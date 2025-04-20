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
    const res = await API.get(ApiRoutes.cart.cart, {
      params: {
        ...params
      }
    });
    
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export async function POST(
  data: Request,
) {
  try {
    const body = await data.json();

    const API = await getServerAxios();
    const res = await API.post(ApiRoutes.cart.cart, body);

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}
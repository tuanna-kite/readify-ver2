import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    if (!id) {
      throw new Error("Id is required");
    }

    const { searchParams } = new URL(request.url);
    const queryParams = Object.fromEntries(searchParams.entries());

    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.orders.orderById(id));

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export async function PATCH(
  data: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await data.json();
    const API = await getServerAxios();
    const res = await API.patch(ApiRoutes.orders.orderById(id), body);

    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

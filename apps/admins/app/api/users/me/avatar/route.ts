import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

async function PATCH(
  data: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await data.json();
    const API = await getServerAxios();
    const res = await API.patch(ApiRoutes.users.userMe, body);
    
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export {
  PATCH,
}
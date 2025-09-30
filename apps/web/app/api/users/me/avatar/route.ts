import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

async function PATCH(
  data: Request
) {
  try {
    const formData = await data.formData();
    const API = await getServerAxios({contentType: 'multipart/form-data'});
    const res = await API.patch(ApiRoutes.users.changeAvatar, formData);
    
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

export {
  PATCH,
}
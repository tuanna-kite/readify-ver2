import { getServerAxios } from "@/lib/apis/api";
import {
  handleApiError,
  handleSuccessResponse,
} from "@/lib/apis/utils/api-response.util";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function GET(
  request: Request,
  // { params }: { params: { id: string } }
) {
  try {
    const paths = request.url.split("/");
    const id = paths[paths.length - 1];
    // const { id } = params;
    // if (!id) {
    //   throw new Error('Id is required');
    // }

    // const { searchParams } = new URL(request.url);
    // const queryParams = Object.fromEntries(searchParams.entries());

    const API = await getServerAxios();
    const res = await API.get(ApiRoutes.read.readById(id));
    console.log("=======================");
    console.log(res);
    console.log("=======================");
    return handleSuccessResponse(res.data);
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

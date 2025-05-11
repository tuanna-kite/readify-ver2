import { cookies } from "next/headers";
import { handleApiError } from "@/lib/apis/utils/api-response.util";
import { Env, EnvironmentType } from "@/config/environment";

export async function POST(req: Request, res: any  ): Promise<any> {
  try {
    res.setHeader(
      "Set-Cookie",
      (await cookies()).delete("accessToken"),
      (await cookies()).delete("refreshToken")
    );

    // res.clearCookie("accessToken");
    // res.clearCookie("refreshToken");
    // // ✅ Store tokens securely in HttpOnly cookies
    // (await cookies()).set("accessToken", "", {
    //   httpOnly: true,
    //   secure: Env.NODE_ENV === EnvironmentType.production,
    //   sameSite: "strict",
    //   maxAge: 1 * 60, // 15 minutes
    // });
    //
    // (await cookies()).set("refreshToken", "", {
    //   httpOnly: true,
    //   secure: Env.NODE_ENV === EnvironmentType.production,
    //   sameSite: "strict",
    //   maxAge: 7 * 24 * 60 * 60, // 7 days
    // });
  } catch (error: unknown) {
    return handleApiError(error);
  }
}

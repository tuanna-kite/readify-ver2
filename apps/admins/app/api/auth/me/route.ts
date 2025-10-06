import { NextRequest, NextResponse } from "next/server";
import { getServerAxios } from "@/lib/apis/api";

export async function GET(request: NextRequest) {
  try {
    // Get server axios instance with authentication
    const serverAxios = await getServerAxios();

    // Call the backend API to get user info
    const response = await serverAxios.get("/users/me");

    // Return the user data
    return NextResponse.json(response, { status: 200 });
  } catch (error: any) {
    console.error("Get user API error:", error);

    // Handle authentication error
    if (error.response?.status === 401) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Generic error response
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

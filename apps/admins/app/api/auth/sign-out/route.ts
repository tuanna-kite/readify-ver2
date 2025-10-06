import { NextRequest, NextResponse } from "next/server";
import { getServerAxios } from "@/lib/apis/api";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    // Get server axios instance
    const serverAxios = await getServerAxios();

    // Call the backend logout API
    await serverAxios.post("/auth/sign-out");

    // Clear cookies on the server side
    const cookieStore = await cookies();
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    return NextResponse.json(
      { message: "Signed out successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Sign-out API error:", error);

    // Even if backend call fails, clear cookies
    const cookieStore = await cookies();
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    return NextResponse.json(
      { message: "Signed out successfully" },
      { status: 200 }
    );
  }
}

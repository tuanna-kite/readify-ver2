import { NextRequest, NextResponse } from "next/server";
import { getServerAxios } from "@/lib/apis/api";
import { cookies } from "next/headers";

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    // Get server axios instance
    const serverAxios = await getServerAxios();

    // Call the backend API
    const response: any = await serverAxios.post("/auth/sign-in", {
      email,
      password,
    });


    // Set cookies if login successful
    if (response.data?.accessToken && response.data?.refreshToken) {
      const cookieStore = await cookies();
      
      // Set access token (15 minutes)
      cookieStore.set("accessToken", response.data.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 15 * 60, // 15 minutes
      });

      // Set refresh token (7 days)
      cookieStore.set("refreshToken", response.data.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60, // 7 days
      });
    }

    // Return the full response from backend (without tokens)
    const responseData = response.data || response;
    const { accessToken, refreshToken, ...userData } = responseData;
    
    // If userData is empty, return the original response structure
    if (Object.keys(userData).length === 0) {
      return NextResponse.json({
        status: "success",
        message: "Login successful",
        data: {}
      }, { status: 200 });
    }

    return NextResponse.json(userData, { status: 200 });
  } catch (error: any) {
    console.error("Sign-in API error:", error);

    // Handle different error types
    if (error.response?.status === 401) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    if (error.response?.status === 422) {
      return NextResponse.json(
        { message: "Validation error", errors: error.response.data.errors },
        { status: 422 }
      );
    }

    // Generic error response
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

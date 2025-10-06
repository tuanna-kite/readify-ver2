import { NextRequest, NextResponse } from "next/server";
import { getServerAxios } from "@/lib/apis/api";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '10';
    const search = searchParams.get('search') || '';
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'DESC';

    // Get server axios instance
    const serverAxios = await getServerAxios();

    // Call the backend API
    const response = await serverAxios.get("/admin/categories/paginate", {
      params: {
        page: parseInt(page),
        limit: parseInt(limit),
        search,
        sortBy,
        sortOrder,
      }
    });

    // Return the response from backend
    return NextResponse.json(response, { status: 200 });
  } catch (error: any) {
    console.error("Get paginated categories API error:", error);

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

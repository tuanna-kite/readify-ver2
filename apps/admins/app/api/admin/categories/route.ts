import { NextRequest, NextResponse } from "next/server";
import { getServerAxios } from "@/lib/apis/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description } = body;

    // Validate required fields
    if (!name) {
      return NextResponse.json(
        { message: "Category name is required" },
        { status: 400 }
      );
    }

    // Get server axios instance
    const serverAxios = await getServerAxios();

    // Call the backend API
    const response = await serverAxios.post("/admin/categories", {
      name,
      description,
    });

    // Return the response from backend
    return NextResponse.json(response, { status: 201 });
  } catch (error: any) {
    console.error("Create category API error:", error);

    // Handle different error types
    if (error.response?.status === 400) {
      return NextResponse.json(
        { message: "Validation error", errors: error.response.data.errors },
        { status: 400 }
      );
    }

    if (error.response?.status === 409) {
      return NextResponse.json(
        { message: "Category already exists" },
        { status: 409 }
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
    const response = await serverAxios.get("/admin/categories", {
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
    console.error("Get categories API error:", error);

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

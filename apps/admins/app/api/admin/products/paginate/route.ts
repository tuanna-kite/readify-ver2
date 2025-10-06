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

    const serverAxios = await getServerAxios();
    const response = await serverAxios.get("/admin/products/paginate", {
      params: {
        page: parseInt(page),
        limit: parseInt(limit),
        search,
        sortBy,
        sortOrder,
      },
    });

    return NextResponse.json(response, { status: 200 });
  } catch (error: any) {
    const status = error?.response?.status ?? 500;
    const data = error?.response?.data ?? { message: "Internal Server Error" };
    return NextResponse.json(data, { status });
  }
}



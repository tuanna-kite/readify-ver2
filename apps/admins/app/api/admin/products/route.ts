"use server";

import { NextResponse } from "next/server";
import { getServerAxios } from "@/lib/apis/api";
import { ApiRoutes } from "@/lib/routes/ApiRoutes";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const API = await getServerAxios();

    const result = await API.post(ApiRoutes.admin.products, body);
    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    const status = error?.response?.status ?? 500;
    const data = error?.response?.data ?? { message: "Internal Server Error" };
    return NextResponse.json(data, { status });
  }
}



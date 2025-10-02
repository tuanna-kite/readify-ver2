"use client";

import React from "react";
import { ArrowRight2 } from "iconsax-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "web/components/ui/input";

export default function CreateCategoryPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header with Breadcrumb */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Thêm Danh Mục</h1>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <ArrowRight2 size="16" color="#6B7280" />
          <span>Danh mục</span>
          <ArrowRight2 size="16" color="#6B7280" />
          <span className="text-primary-600 font-medium">Thêm danh mục</span>
        </div>
      </div>

      {/* Main Card */}
      <Card className="border-none bg-white rounded-3xl">
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Tên danh mục</label>
              <Input
                placeholder="Nhập tên danh mục"
                className="h-11 rounded-lg border-gray-200"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Mô tả danh mục</label>
              <textarea
                placeholder="Nhập mô tả"
                className="min-h-[180px] w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
              />
            </div>

            <div>
              <Button className="h-10 px-6 bg-primary-600 hover:bg-[#6A0D18] text-white rounded-xl">Lưu</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

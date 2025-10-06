"use client";

import React from "react";
import { ArrowRight2 } from "iconsax-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useCategory } from "@/hooks/useCategory";

const createCategorySchema = z.object({
  name: z
    .string()
    .min(1, "Tên danh mục là bắt buộc")
    .min(2, "Tên danh mục phải có ít nhất 2 ký tự"),
  description: z
    .string()
    .min(1, "Mô tả danh mục là bắt buộc")
    .min(10, "Mô tả phải có ít nhất 10 ký tự"),
  slug: z.string().optional(),
});

type CreateCategoryFormData = z.infer<typeof createCategorySchema>;

export default function CreateCategoryPage() {
  const router = useRouter();
  const { createCategoryMutation } = useCategory();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateCategoryFormData>({
    resolver: zodResolver(createCategorySchema),
  });

  const onSubmit = async (data: CreateCategoryFormData) => {
    const data2 = {...data, slug: 'slug'}

    try {
      await createCategoryMutation.mutateAsync(data2);
      router.push("/category");
    } catch (error) {
      // Error is handled in the mutation's onError
      console.error("Create category error:", error);
    }
  };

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
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Tên danh mục</label>
              <Input
                placeholder="Nhập tên danh mục"
                className={`h-11 rounded-lg border-gray-200 ${
                  errors.name ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
                }`}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Mô tả danh mục</label>
              <textarea
                placeholder="Nhập mô tả"
                className={`min-h-[180px] w-full rounded-lg border bg-white px-3 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 ${
                  errors.description ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-gray-200"
                }`}
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            <div className="flex gap-3">
              <Button 
                type="submit"
                disabled={isSubmitting || createCategoryMutation.isPending}
                className="h-10 px-6 bg-primary-600 hover:bg-[#6A0D18] text-white rounded-xl"
              >
                {isSubmitting || createCategoryMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Đang lưu...
                  </div>
                ) : (
                  "Lưu"
                )}
              </Button>
              <Button 
                type="button"
                variant="outline"
                onClick={() => router.push("/category")}
                className="h-10 px-6 rounded-xl"
              >
                Hủy
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

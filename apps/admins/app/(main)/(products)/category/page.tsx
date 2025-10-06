"use client";

import React from "react";
import { SearchNormal1, Add, Edit2, Trash, ArrowRight2, ArrowLeft2 } from "iconsax-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useCategories, useCategory } from "@/hooks/useCategory";
import { useState } from "react";

export default function CategoryPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);

  const { data: categoriesData, isLoading, error } = useCategories({
    page: currentPage,
    limit,
    search: searchTerm,
    sortBy: 'createdAt',
    sortOrder: 'DESC',
  });

  const { deleteCategoryMutation } = useCategory();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa danh mục này?")) {
      try {
        await deleteCategoryMutation.mutateAsync(id);
      } catch (error) {
        console.error("Delete error:", error);
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };
  return (
    <div className="space-y-6 p-6">
      {/* Header with Breadcrumb */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Danh sách Danh mục</h1>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <ArrowRight2 size="16" color="#6B7280" />
          <span>Danh mục</span>
          <ArrowRight2 size="16" color="#6B7280" />
          <span className="text-primary-600 font-medium">Danh sách</span>
        </div>
      </div>

      {/* Main Card */}
      <Card className="border-none bg-white rounded-3xl">
        {/* Search and Add Button */}
        <div className="p-6 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <SearchNormal1
              color="#9CA3AF"
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <Input
              placeholder="Tìm kiếm..."
              className="pl-10 h-11 rounded-lg border-gray-200"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
          <Button onClick={() => router.push('/create-category')} className="h-11 px-6 bg-primary-600 hover:bg-[#6A0D18] text-white rounded-xl">
            <Add size="20" color="white" className="mr-2" />
            Thêm mới
          </Button>
        </div>

        {/* Table */}
        <CardContent className="p-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="flex flex-col items-center gap-4">
                <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-600">Đang tải danh mục...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-center">
                <p className="text-red-600 mb-4">Có lỗi xảy ra khi tải danh mục</p>
                <Button onClick={() => window.location.reload()} variant="outline">
                  Thử lại
                </Button>
              </div>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent bg-gray-50/50">
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Danh mục
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Mô tả
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Ngày tạo
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-24"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categoriesData?.data?.items?.map((category: any) => (
                  <TableRow key={category.id}>
                    <TableCell>
                      <span className="text-sm font-medium text-gray-900">{category.name}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600 line-clamp-2">
                        {category.description || "Không có mô tả"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{formatDate(category.createdAt)}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                          <Edit2 size={18} color="#22AD5C" />
                        </button>
                        <button 
                          onClick={() => handleDelete(category.id)}
                          disabled={deleteCategoryMutation.isPending}
                          className="p-1.5 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        >
                          <Trash size={18} color="#F23030" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>

        {/* Pagination */}
        {categoriesData?.data?.meta && (
          <div className="px-6 py-4 flex items-center justify-between">
            <span className="text-sm text-gray-600">
              {((currentPage - 1) * limit) + 1}-{Math.min(currentPage * limit, categoriesData.data.meta.total)} of {categoriesData.data.meta.total}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-9 w-9 p-0 rounded-lg border-0"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <ArrowLeft2 size="16" color="#1F2A37" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-9 w-9 p-0 rounded-lg border-0"
                disabled={currentPage >= (categoriesData.data.meta.totalPages || 1)}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                <ArrowRight2 size="16" color="#1F2A37" />
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

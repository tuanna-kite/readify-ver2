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
import { Input } from "web/components/ui/input";
import { useRouter } from "next/navigation";

type Category = {
  id: string;
  name: string;
  quantity: number;
  dateAdded: string;
};

const categories: Category[] = [
  { id: "1", name: "Truyện tranh", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "2", name: "Văn học", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "3", name: "Kinh tế", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "4", name: "Sách - Truyện thiếu nhi", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "5", name: "Sách Teen", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "6", name: "Sách cho cha mẹ", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "7", name: "Thường thức - Đời sống", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "8", name: "Y học - Sức khỏe", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "9", name: "Bách khoa tri thức", quantity: 1638, dateAdded: "25/12/2024" },
  { id: "10", name: "Danh nhân - Văn hóa - Du lịch", quantity: 1638, dateAdded: "25/12/2024" },
];

export default function CategoryPage() {
  const router = useRouter();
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
            />
          </div>
          <Button onClick={() => router.push('/create-category')} className="h-11 px-6 bg-primary-600 hover:bg-[#6A0D18] text-white rounded-xl">
            <Add size="20" color="white" className="mr-2" />
            Thêm mới
          </Button>
        </div>

        {/* Table */}
        <CardContent className="p-6">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent bg-gray-50/50">
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Danh mục
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">
                  SL
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Ngày thêm
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-24"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell>
                    <span className="text-sm font-medium text-gray-900">{category.name}</span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-sm font-medium text-gray-900">{category.quantity.toLocaleString()}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">{category.dateAdded}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <Edit2 size={18} color="#22AD5C" />
                      </button>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash size={18} color="#F23030" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>

        {/* Pagination */}
        <div className="px-6 py-4 flex items-center justify-between">
          <span className="text-sm text-gray-600">1-10 of 20</span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-9 w-9 p-0 rounded-lg border-0"
            >
              <ArrowLeft2 size="16" color="#1F2A37" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-9 w-9 p-0 rounded-lg border-0"
            >
              <ArrowRight2 size="16" color="#1F2A37" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

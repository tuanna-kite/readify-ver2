"use client";

import React, { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SearchNormal1, Add, Edit, Trash, ArrowLeft2, ArrowRight2 } from "iconsax-react";

// Định nghĩa kiểu dữ liệu cho thuộc tính
interface Property {
  id: string;
  name: string;
  value: string;
  dateAdded: string;
}

// Dữ liệu mẫu
const sampleData: Property[] = [
  {
    id: "1",
    name: "Màu sắc",
    value: "Blue, green, white",
    dateAdded: "25/12/2024"
  },
  {
    id: "2", 
    name: "Size",
    value: "S, M, L, XL",
    dateAdded: "25/12/2024"
  },
  {
    id: "3",
    name: "Chất liệu", 
    value: "Cotton, Polyster",
    dateAdded: "25/12/2024"
  },
  {
    id: "4",
    name: "Phong cách",
    value: "Classic, mordern, ethnic, western", 
    dateAdded: "25/12/2024"
  },
  {
    id: "5",
    name: "Sách Teen",
    value: "Fresh, Frozen, Marinated",
    dateAdded: "25/12/2024"
  },
  {
    id: "6",
    name: "Trọng lượng",
    value: "1kg, 2kg, 3kg, over 5kg",
    dateAdded: "25/12/2024"
  },
  {
    id: "7",
    name: "Bao bì",
    value: "Plastic box, paper, nylon, tin cans",
    dateAdded: "25/12/2024"
  }
];

const PropertyPage = () => {
  const [searchValue, setSearchValue] = useState("");
  const [data] = useState<Property[]>(sampleData);

  // Định nghĩa columns cho bảng
  const columns: ColumnDef<Property>[] = [
    {
      accessorKey: "name",
      header: "THUỘC TÍNH",
      cell: ({ row }) => (
        <div className="font-medium text-gray-900">{row.getValue("name")}</div>
      ),
    },
    {
      accessorKey: "value", 
      header: "GIÁ TRỊ",
      cell: ({ row }) => (
        <div className="text-gray-600">{row.getValue("value")}</div>
      ),
    },
    {
      accessorKey: "dateAdded",
      header: "NGÀY THÊM", 
      cell: ({ row }) => (
        <div className="text-gray-600">{row.getValue("dateAdded")}</div>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 p-0 hover:bg-green-50"
            onClick={() => handleEdit(row.original.id)}
          >
            <Edit size={16} color="#10B981" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 p-0 hover:bg-red-50"
            onClick={() => handleDelete(row.original.id)}
          >
            <Trash size={16} color="#EF4444" />
          </Button>
        </div>
      ),
    },
  ];

  const handleEdit = (id: string) => {
    console.log("Edit property:", id);
  };

  const handleDelete = (id: string) => {
    console.log("Delete property:", id);
  };

  const handleAddNew = () => {
    console.log("Add new property");
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Danh Sách Thuộc Tính</h1>
        <div className="text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <span className="mx-2">/</span>
          <span>Thuộc tính</span>
          <span className="mx-2">/</span>
          <span className="text-primary font-medium">Danh sách</span>
        </div>
      </div>

      {/* Main Card */}
      <Card className="bg-white">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            {/* Search */}
            <div className="relative w-[440px]">
              <Input
                placeholder="Tìm kiếm..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pr-10"
              />
              <SearchNormal1 
                size={20} 
                color="#6B7280" 
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              />
            </div>

            {/* Add Button */}
            <Button onClick={handleAddNew} className="bg-primary hover:bg-primary/80 rounded-xl">
              <Add size={20} color="white" />
              Thêm mới
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Data Table */}
          <DataTable columns={columns} data={data} />
        </CardContent>

        {/* Pagination */}
        <div className="flex items-center justify-end p-6 pt-4">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">1-10 of 20</span>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ArrowLeft2 size={16} color="#6B7280" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ArrowRight2 size={16} color="#6B7280" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PropertyPage;
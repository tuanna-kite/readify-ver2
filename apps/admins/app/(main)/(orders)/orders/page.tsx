"use client";

import React, { useState, useMemo, useEffect } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  SearchNormal1,
  Edit,
  Eye,
  Trash,
  ArrowLeft2,
  ArrowRight2,
  Printer,
  Edit2,
} from "iconsax-react";
import Image from "next/image";
import BookItem from "@/components/common/book-item";
import { usePaginatedOrders } from "@/hooks/useOrders";
import { Order as ApiOrder, OrderStatus } from "@/lib/apis/interfaces/order.interface";

// Định nghĩa kiểu dữ liệu cho đơn hàng (UI)
interface Order {
  id: string;
  product: {
    image: string;
    title: string;
    author: string;
  };
  customer: string;
  transactionId: string;
  price: string;
  stock: number;
  status: OrderStatus;
  dateAdded: string;
}

// Dữ liệu mẫu (fallback khi không có API data)
const sampleData: Order[] = [
  {
    id: "1",
    product: {
      image: "/images/book1.jpg",
      title: "Phi lý trí",
      author: "Nguyễn Lân",
    },
    customer: "Jaydon Baptista",
    transactionId: "#77123",
    price: "300C",
    stock: 134,
    status: "PENDING",
    dateAdded: "25/12/2024",
  },
  {
    id: "2",
    product: {
      image: "/images/book2.jpg",
      title: "Điên loạn",
      author: "Nguyễn Lân",
    },
    customer: "Jaydon Baptista",
    transactionId: "#77123",
    price: "300C",
    stock: 0,
    status: "SHIPPED",
    dateAdded: "25/12/2024",
  },
  {
    id: "3",
    product: {
      image: "/images/book3.jpg",
      title: "Tình mình trong thế giới hậu tuổi thơ",
      author: "Nguyễn Lân",
    },
    customer: "Jaydon Baptista",
    transactionId: "#77123",
    price: "300C",
    stock: 120,
    status: "PROCESSING",
    dateAdded: "25/12/2024",
  },
  {
    id: "4",
    product: {
      image: "/images/book4.jpg",
      title: "Đò dọc",
      author: "Nguyễn Lân",
    },
    customer: "Jaydon Baptista",
    transactionId: "#77123",
    price: "300C",
    stock: 62,
    status: "DELIVERED",
    dateAdded: "25/12/2024",
  },
  {
    id: "5",
    product: {
      image: "/images/book5.jpg",
      title: "Đôi mắt màu ngô non",
      author: "Nguyễn Lân",
    },
    customer: "Jaydon Baptista",
    transactionId: "#77123",
    price: "300C",
    stock: 23,
    status: "CANCELLED",
    dateAdded: "25/12/2024",
  },
  {
    id: "6",
    product: {
      image: "/images/book6.jpg",
      title: "Người bán bàng vĩ đại nhất thế giới",
      author: "Nguyễn Lân",
    },
    customer: "Jaydon Baptista",
    transactionId: "#77123",
    price: "300C",
    stock: 3,
    status: "REFUNDED",
    dateAdded: "25/12/2024",
  },
];

// Component Status Badge
const StatusBadge = ({ status }: { status: OrderStatus }) => {
  const statusConfig = {
    PENDING: { label: "Chờ xử lý", className: "bg-orange-100 text-orange-600" },
    CONFIRMED: { label: "Đã xác nhận", className: "bg-blue-100 text-blue-600" },
    PROCESSING: {
      label: "Đang xử lý",
      className: "bg-yellow-100 text-yellow-600",
    },
    SHIPPED: { label: "Đang giao", className: "bg-purple-100 text-purple-600" },
    DELIVERED: { label: "Đã giao", className: "bg-green-100 text-green-600" },
    CANCELLED: { label: "Đã hủy", className: "bg-red-100 text-red-600" },
    REFUNDED: { label: "Hoàn tiền", className: "bg-pink-100 text-pink-600" },
  };

  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
};

export default function OrdersPage() {
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue);
      setCurrentPage(1); // Reset to first page when searching
    }, 500);

    return () => clearTimeout(timer);
  }, [searchValue]);

  // API call với pagination và search
  const { data: ordersResponse, isLoading, error } = usePaginatedOrders({
    page: currentPage,
    limit: pageSize,
    search: debouncedSearch || undefined,
    sortBy: "createdAt",
    sortOrder: "DESC",
  });

  // Transform API data to UI format
  const data = useMemo(() => {
    if (!ordersResponse?.data) return sampleData; // Fallback to sample data
    
    return ordersResponse.data.map((order: ApiOrder) => ({
      id: order.id,
      product: {
        image: "/images/book1.jpg", // Placeholder - cần lấy từ order.items[0]
        title: order.items[0]?.productName || "Sản phẩm",
        author: "Tác giả", // Placeholder - cần thêm vào API
      },
      customer: `User ${order.userId}`, // Placeholder - cần lấy thông tin user
      transactionId: `#${order.id.slice(-6)}`,
      price: `${order.totalAmount.toLocaleString()}đ`,
      stock: order.items.reduce((sum, item) => sum + item.quantity, 0),
      status: order.status,
      dateAdded: new Date(order.createdAt).toLocaleDateString("vi-VN"),
    }));
  }, [ordersResponse]);

  // Định nghĩa columns cho bảng
  const columns: ColumnDef<Order>[] = [
    {
      accessorKey: "product",
      header: "SẢN PHẨM",
      cell: ({ row }) => {
        const product = row.getValue("product") as Order["product"];
        return <BookItem product={product} />;
      },
    },
    {
      accessorKey: "customer",
      header: "KHÁCH HÀNG",
      cell: ({ row }) => (
        <div className="text-gray-900">{row.getValue("customer")}</div>
      ),
    },
    {
      accessorKey: "transactionId",
      header: "MÃ GD",
      cell: ({ row }) => (
        <div className="text-gray-900">{row.getValue("transactionId")}</div>
      ),
    },
    {
      accessorKey: "price",
      header: "GIÁ",
      cell: ({ row }) => (
        <div className="text-gray-900">{row.getValue("price")}</div>
      ),
    },
    {
      accessorKey: "stock",
      header: "KHO",
      cell: ({ row }) => (
        <div className="text-gray-900">{row.getValue("stock")}</div>
      ),
    },
    {
      accessorKey: "status",
      header: "TRẠNG THÁI",
      cell: ({ row }) => {
        const status = row.getValue("status") as Order["status"];
        return <StatusBadge status={status} />;
      },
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
            className="h-8 w-8 p-0 hover:bg-primary/10"
            onClick={() => handleView(row.original.id)}
          >
            <Printer size={16} color="#800020" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 p-0 hover:bg-green-50"
            onClick={() => handleEdit(row.original.id)}
          >
            <Edit2 size={16} color="#22AD5C" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 p-0 hover:bg-red-50"
            onClick={() => handleDelete(row.original.id)}
          >
            <Trash size={16} color="#F23030" />
          </Button>
        </div>
      ),
    },
  ];

  const handleEdit = (id: string) => {
    console.log("Edit order:", id);
  };

  const handleView = (id: string) => {
    console.log("View order:", id);
  };

  const handleDelete = (id: string) => {
    console.log("Delete order:", id);
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Danh Sách Đơn Hàng</h1>
        <div className="text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <span className="mx-2">/</span>
          <span>Đơn hàng</span>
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
          </div>
        </CardHeader>

        <CardContent className="px-6">
          {/* Data Table */}
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-gray-500">Đang tải dữ liệu...</div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-red-500">Có lỗi xảy ra khi tải dữ liệu</div>
            </div>
          ) : (
            <DataTable columns={columns} data={data} />
          )}
        </CardContent>

        {/* Pagination */}
        {ordersResponse && (
          <div className="flex items-center justify-end p-6 pt-4">
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">
                {((currentPage - 1) * pageSize) + 1}-{Math.min(currentPage * pageSize, ordersResponse.total)} of {ordersResponse.total}
              </span>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                >
                  <ArrowLeft2 size={16} color="#6B7280" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  disabled={currentPage >= ordersResponse.totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                >
                  <ArrowRight2 size={16} color="#6B7280" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

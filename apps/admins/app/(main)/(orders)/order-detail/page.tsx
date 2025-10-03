"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import BookItem from "@/components/common/book-item";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type OrderStatus = "cho-giai-quyet" | "hoan-thanh" | "hoan-tien" | "da-huy";

type OrderItem = {
  id: string;
  title: string;
  author: string;
  part: string;
  price: string;
  imageUrl: string;
};

type OrderDetail = {
  id: string;
  date: string;
  status: OrderStatus;
  customer: {
    name: string;
    phone: string;
    email: string;
  };
  paymentSummary: {
    totalItems: number;
    subtotal: string;
    voucher: string;
    tax: string;
    method: string;
    total: string;
  };
  items: OrderItem[];
};

const sample: OrderDetail = {
  id: "#192847",
  date: "25/12/2024",
  status: "cho-giai-quyet",
  customer: {
    name: "Jaydon Baptista",
    phone: "0345622456",
    email: "example@gmail.com",
  },
  paymentSummary: {
    totalItems: 3,
    subtotal: "199.000đ",
    voucher: "0đ",
    tax: "0đ",
    method: "Quét QR code",
    total: "297.000đ",
  },
  items: [
    {
      id: "i1",
      title: "Tình minh trong thế giới hậu tuổi thơ",
      author: "Nguyên Lân",
      part: "Tập 1",
      price: "99.000đ",
      imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=TM",
    },
    {
      id: "i2",
      title: "Tình minh trong thế giới hậu tuổi thơ",
      author: "Nguyên Lân",
      part: "Tập 2",
      price: "99.000đ",
      imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=TM",
    },
    {
      id: "i3",
      title: "Tình minh trong thế giới hậu tuổi thơ",
      author: "Nguyên Lân",
      part: "Tập 3",
      price: "99.000đ",
      imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=TM",
    },
  ],
};

function StatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, { label: string; className: string }> = {
    "cho-giai-quyet": {
      label: "Chờ giải quyết",
      className: "bg-amber-50 text-amber-600 border border-amber-200",
    },
    "hoan-thanh": {
      label: "Hoàn thành",
      className: "bg-emerald-50 text-emerald-600 border border-emerald-200",
    },
    "hoan-tien": {
      label: "Hoàn tiền",
      className: "bg-fuchsia-50 text-fuchsia-600 border border-fuchsia-200",
    },
    "da-huy": {
      label: "Đã hủy",
      className: "bg-rose-50 text-rose-600 border border-rose-200",
    },
  };
  const cfg = map[status];
  return (
    <Badge
      className={`rounded-full px-3 py-1 text-xs font-medium ${cfg.className}`}
    >
      {cfg.label}
    </Badge>
  );
}

export default function OrderDetailPage() {
  const [detail, setDetail] = useState<OrderDetail>(sample);
  type Row = {
    id: string;
    product: { image: string; title: string; author: string };
    part: string;
    price: string;
  };
  const rows: Row[] = detail.items.map((it) => ({
    id: it.id,
    product: { image: it.imageUrl, title: it.title, author: it.author },
    part: it.part,
    price: it.price,
  }));

  const columns: ColumnDef<Row>[] = [
    {
      accessorKey: "product",
      header: "SẢN PHẨM",
      meta: { headerClassName: "text-left", cellClassName: "text-left" },
      cell: ({ row }) => {
        const product = row.getValue("product") as Row["product"];
        return <BookItem product={product} />;
      },
    },
    {
      accessorKey: "part",
      header: "Phân loại",
      meta: { headerClassName: "text-center", cellClassName: "text-center" },
      cell: ({ row }) => <span className="text-sm text-gray-600">{row.getValue("part") as string}</span>,
    },
    {
      accessorKey: "price",
      header: "GIÁ",
      meta: { headerClassName: "text-right", cellClassName: "text-right" },
      cell: ({ row }) => <span className="text-sm font-medium text-gray-900">{row.getValue("price") as string}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header + actions */}
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Chi Tiết Đơn Hàng</h1>
        <div className="text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <span className="mx-2">/</span>
          <span>Đơn hàng</span>
          <span className="mx-2">/</span>
          <span className="text-primary font-medium">Chi tiết đơn hàng</span>
        </div>
      </div>

      {/* Top summary */}
      <Card className="bg-white mt-10">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex flex-row gap-4">
              <div className="text-base font-semibold text-gray-900">
                {detail.id}
              </div>
              <StatusBadge status={detail.status} />
            </div>

            <div className="text-xs text-gray-500">
              Ngày đặt hàng: {detail.date}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              className="rounded-xl h-10 text-[#F23030] border-[#F23030]"
            >
              Hủy
            </Button>
            <Button className="rounded-xl h-10">Xác nhận thanh toán</Button>
          </div>
        </CardContent>
      </Card>

      {/* Two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-white">
            <CardContent className="p-6">
              <DataTable columns={columns} data={rows} />
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <Card className="bg-white">
            <CardHeader className="py-4">
              <div className="text-sm font-semibold text-gray-900">
                Khách hàng
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex flex-col">
                <span className="text-gray-500">Tên</span>
                <span className="text-gray-900">{detail.customer.name}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500">Số điện thoại</span>
                <span className="text-gray-900">{detail.customer.phone}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500">Email</span>
                <span className="text-gray-900">{detail.customer.email}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="py-4">
              <div className="text-sm font-semibold text-gray-900">
                Thông tin thanh toán
              </div>
            </CardHeader>
            <CardContent className="divide-y divide-[#DFE4EA] text-sm">
              <div className="flex items-center justify-between text-gray-600 py-3">
                <span>Thông tin thanh toán</span>
                <span className="font-semibold">{detail.paymentSummary.totalItems} sản phẩm</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-500">Tổng tiền hàng</span>
                <span className="font-semibold">
                  {detail.paymentSummary.subtotal}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-500">Voucher</span>
                <span className="font-semibold">
                  {detail.paymentSummary.voucher}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-500">Thuế</span>
                <span className="font-semibold">
                  {detail.paymentSummary.tax}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-500">Phương thức thanh toán</span>
                <button className="font-semibold text-[#00B8DB]">
                  {detail.paymentSummary.method}
                </button>
              </div>
              <div className="pt-2 flex items-center justify-between py-3">
                <span className="text-gray-500">Tổng</span>
                <span className="font-semibold text-primary">
                  {detail.paymentSummary.total}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

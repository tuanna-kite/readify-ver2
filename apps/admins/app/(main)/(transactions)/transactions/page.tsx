"use client";

import React, { useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import BookItem from "@/components/common/book-item";
import {
  SearchNormal1,
  Eye,
  Edit,
  Trash,
  Printer,
  ArrowLeft2,
  ArrowRight2,
} from "iconsax-react";

type TransactionStatus =
  | "cho-giai-quyet"
  | "hoan-thanh"
  | "hoan-tien"
  | "da-huy";

type Transaction = {
  id: string;
  product: {
    image: string;
    title: string;
    author: string;
  };
  customer: string;
  code: string;
  price: string;
  qty: number;
  status: TransactionStatus;
  date: string;
};

const sampleTransactions: Transaction[] = [
  {
    id: "t1",
    product: {
      image: "https://placehold.co/28x42/e2e8f0/64748b?text=PL",
      title: "Phi lý trí",
      author: "Nguyên Lân",
    },
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 134,
    status: "cho-giai-quyet",
    date: "25/12/2024",
  },
  {
    id: "t2",
    product: {
      image: "https://placehold.co/28x42/e2e8f0/64748b?text=DL",
      title: "Điên loạn",
      author: "Nguyên Lân",
    },
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 0,
    status: "cho-giai-quyet",
    date: "25/12/2024",
  },
  {
    id: "t3",
    product: {
      image: "https://placehold.co/28x42/e2e8f0/64748b?text=LT",
      title: "Lối tư duy",
      author: "Nguyên Lân",
    },
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 0,
    status: "hoan-thanh",
    date: "25/12/2024",
  },
  {
    id: "t4",
    product: {
      image: "https://placehold.co/28x42/e2e8f0/64748b?text=DD",
      title: "Độ dọc",
      author: "Nguyên Lân",
    },
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 120,
    status: "hoan-thanh",
    date: "25/12/2024",
  },
  {
    id: "t5",
    product: {
      image: "https://placehold.co/28x42/e2e8f0/64748b?text=MN",
      title: "Đôi mắt màu ngô non",
      author: "Nguyên Lân",
    },
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 0,
    status: "hoan-tien",
    date: "25/12/2024",
  },
  {
    id: "t6",
    product: {
      image: "https://placehold.co/28x42/e2e8f0/64748b?text=NB",
      title: "Người bán hàng vĩ đại nhất thế giới",
      author: "Nguyên Lân",
    },
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 64,
    status: "da-huy",
    date: "25/12/2024",
  },
];

function StatusBadge({ status }: { status: TransactionStatus }) {
  const map: Record<TransactionStatus, { label: string; className: string }> = {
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

export default function TransactionsPage() {
  const [searchValue, setSearchValue] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const data = sampleTransactions;

  const filtered = useMemo(() => {
    return data.filter((t) => {
      const matchText =
        `${t.product.title} ${t.product.author} ${t.customer} ${t.code}`
          .toLowerCase()
          .includes(searchValue.toLowerCase());
      const matchStatus = statusFilter ? t.status === statusFilter : true;
      return matchText && matchStatus;
    });
  }, [data, searchValue, statusFilter]);

  const columns: ColumnDef<Transaction>[] = [
    {
      accessorKey: "product",
      header: "SẢN PHẨM",
      cell: ({ row }) => {
        const product = row.getValue("product") as Transaction["product"];
        return <BookItem product={product} />;
      },
    },
    {
      accessorKey: "customer",
      header: "KHÁCH HÀNG",
      cell: ({ row }) => (
        <div className="text-gray-900">
          {row.getValue("customer") as string}
        </div>
      ),
    },
    {
      accessorKey: "code",
      header: "MÃ DH",
      cell: ({ row }) => (
        <div className="text-gray-900">{row.getValue("code") as string}</div>
      ),
    },
    {
      accessorKey: "price",
      header: "GIÁ",
      cell: ({ row }) => (
        <div className="text-gray-900">{row.getValue("price") as string}</div>
      ),
    },
    {
      accessorKey: "qty",
      header: "SL",
      cell: ({ row }) => (
        <div className="text-gray-900">{row.getValue("qty") as number}</div>
      ),
    },
    {
      accessorKey: "status",
      header: "TRẠNG THÁI",
      cell: ({ row }) => (
        <StatusBadge status={row.getValue("status") as TransactionStatus} />
      ),
    },
    {
      accessorKey: "date",
      header: "NGÀY THÊM",
      cell: ({ row }) => (
        <div className="text-gray-600">{row.getValue("date") as string}</div>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => {
        const tr = row.original as Transaction;
        return (
          <div className="flex items-center gap-3 justify-end">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label="In"
            >
              <Printer size={20} color="#800020" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label="Sửa"
            >
              <Edit size={20} color="#22AD5C" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label="Xóa"
              onClick={() => console.log("Delete", tr.id)}
            >
              <Trash size={20} color="#F23030" />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          Danh Sách Giao Dịch
        </h1>
        <div className="text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <span className="mx-2">/</span>
          <span>Giao dịch</span>
          <span className="mx-2">/</span>
          <span className="text-primary font-medium">Danh sách</span>
        </div>
      </div>

      <Card className="bg-white">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-4">
            <div className="relative w-[440px] max-w-full">
              <Input
                placeholder="Tìm kiếm..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pr-10 rounded-xl border-[#DFE4EA]"
              />
              <SearchNormal1
                size={20}
                color="#6B7280"
                className="absolute right-3 top-1/2 -translate-y-1/2"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <Select
                value={statusFilter}
                onValueChange={(v) => setStatusFilter(v)}
              >
                <SelectTrigger className="w-[440px] max-w-full h-12  rounded-xl border-[#DFE4EA]">
                  <SelectValue placeholder="Chọn trạng thái" />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#DFE4EA]">
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="cho-giai-quyet">Chờ giải quyết</SelectItem>
                  <SelectItem value="hoan-thanh">Hoàn thành</SelectItem>
                  <SelectItem value="hoan-tien">Hoàn tiền</SelectItem>
                  <SelectItem value="da-huy">Đã hủy</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-white !px-12 border-[1px] hover:text-white text-primary border-primary">Áp dụng</Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-6">
          <DataTable columns={columns} data={filtered} />
        </CardContent>

        <div className="flex items-center justify-end p-6 pt-4">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              1-10 of {filtered.length}
            </span>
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
}

"use client";

import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TransactionStatus = "cho-giai-quyet" | "hoan-thanh" | "hoan-tien" | "da-huy";

type TransactionDetail = {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  paymentMethod: string;
  total: string;
  status: TransactionStatus;
};

const sampleDetail: TransactionDetail = {
  id: "#827381",
  customerName: "Jaydon Baptista",
  customerEmail: "jaydon.baptista@gmail.com",
  customerPhone: "0345622456",
  paymentMethod: "Quét QR code",
  total: "297.000đ",
  status: "cho-giai-quyet",
};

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
    <Badge className={`rounded-full px-3 py-1 text-xs font-medium ${cfg.className}`}>
      {cfg.label}
    </Badge>
  );
}

export default function TransactionDetailPage() {
  const [detail, setDetail] = useState<TransactionDetail>(sampleDetail);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Chi Tiết Giao Dịch</h1>
        <div className="text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <span className="mx-2">/</span>
          <span>Giao dịch</span>
          <span className="mx-2">/</span>
          <span className="text-primary font-medium">Chi tiết giao dịch</span>
        </div>
      </div>

      <Card className="bg-white">
        <CardHeader className="pb-2 flex-row items-start justify-between gap-4">
          <div className="text-base font-semibold text-gray-900">Thông tin</div>
          <Select
            value={detail.status}
            onValueChange={(v: TransactionStatus) => setDetail((d) => ({ ...d, status: v }))}
          >
            <SelectTrigger className="w-[200px] h-10 rounded-xl justify-between px-4 border-[#DFE4EA]">
              <SelectValue placeholder="Chọn trạng thái" className="font-bold" />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#DFE4EA]">
              <SelectItem value="cho-giai-quyet">Chờ giải quyết</SelectItem>
              <SelectItem value="hoan-thanh">Hoàn thành</SelectItem>
              <SelectItem value="hoan-tien">Hoàn tiền</SelectItem>
              <SelectItem value="da-huy">Đã hủy</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>

        <CardContent className="px-6">
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">ID:</span>
              <span className="text-gray-900 font-medium">{detail.id}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Khách hàng:</span>
              <span className="text-gray-900">{detail.customerName}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Email:</span>
              <span className="text-gray-900">{detail.customerEmail}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Điện thoại:</span>
              <span className="text-gray-900">{detail.customerPhone}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Phương thức thanh toán:</span>
              <button className="text-[#00B8DB]">{detail.paymentMethod}</button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Trạng thái:</span>
              <StatusBadge status={detail.status} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">Tổng cộng:</span>
              <span className="text-primary font-semibold ">{detail.total}</span>
            </div>
          </div>

          <div className="pt-8">
            <Button className="px-8 h-12 w-[142px]">Lưu</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


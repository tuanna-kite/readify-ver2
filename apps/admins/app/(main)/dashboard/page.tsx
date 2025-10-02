"use client";

import React from "react";
import type { IconProps as IconsaxIconProps } from "iconsax-react";
import {
  MoneyRecive,
  BitcoinRefresh,
  Convertshape,
  MoneySend,
  ArrowRight2,
  BagHappy,
  Edit2,
  Trash,
  Printer,
  Clock,
  DocumentText,
} from "iconsax-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type IconComponent = React.ComponentType<{
  className?: string;
  size?: number | string;
  color?: string;
  variant?: IconsaxIconProps["variant"];
}>;

type Stat = {
  label: string;
  value: string;
  delta: string;
  note: string;
  icon: IconComponent;
  iconColor: string;
  iconBg: string;
  deltaColor: "green" | "red";
};

type ChartPoint = { label: string; revenue: number; coin: number };

type Product = {
  id: string;
  title: string;
  author: string;
  category: string;
  revenue: string;
  imageUrl: string;
};

type Transaction = {
  id: string;
  title: string;
  author: string;
  qty: number;
  status: "Mới" | "Chờ sách" | "Đang xử lý" | "Chờ xác nhận" | "Thành công";
  imageUrl: string;
};

type Order = {
  id: string;
  productTitle: string;
  author: string;
  customer: string;
  code: string;
  price: string;
  qty: number;
  status: "Mới" | "Đang giao" | "Thành công";
  date: string;
  imageUrl: string;
};

const stats: Stat[] = [
  {
    label: "Tổng doanh thu",
    value: "100,980,000đ",
    delta: "10% ↑",
    note: "+150 hôm nay",
    icon: MoneyRecive,
    iconColor: "#C1363C",
    iconBg: "bg-[#FFECEC]",
    deltaColor: "green",
  },
  {
    label: "Tổng doanh số Coin",
    value: "34,945",
    delta: "10% ↓",
    note: "+150 hôm nay",
    icon: BitcoinRefresh,
    iconColor: "#FF9F1C",
    iconBg: "bg-[#FFF6E9]",
    deltaColor: "red",
  },
  {
    label: "Tổng Coin giao dịch",
    value: "34,945",
    delta: "10% ↑",
    note: "So với tuần trước",
    icon: Convertshape,
    iconColor: "#7C5CFC",
    iconBg: "bg-[#F1EDFF]",
    deltaColor: "green",
  },
  {
    label: "Tổng Coin phát hành",
    value: "69,890",
    delta: "10% ↑",
    note: "So với tuần trước",
    icon: MoneySend,
    iconColor: "#22C55E",
    iconBg: "bg-[#E9F9EF]",
    deltaColor: "green",
  },
];

const chartData: ChartPoint[] = [
  { label: "T2", revenue: 85000, coin: 60000 },
  { label: "T3", revenue: 100000, coin: 70000 },
  { label: "T4", revenue: 95000, coin: 30000 },
  { label: "T5", revenue: 88000, coin: 0 },
  { label: "T6", revenue: 90000, coin: 65000 },
  { label: "T7", revenue: 98000, coin: 45000 },
  { label: "CN", revenue: 86000, coin: 72000 },
];

const bestSellers: Product[] = [
  {
    id: "1",
    title: "Phi lý trí",
    author: "Nguyên Lân",
    category: "Văn học",
    revenue: "634,800",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=PL",
  },
  {
    id: "2",
    title: "Điên loạn",
    author: "Nguyên Lân",
    category: "Văn học",
    revenue: "634,800",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=DL",
  },
  {
    id: "3",
    title: "Lỗi tư duy",
    author: "Nguyên Lân",
    category: "Văn học",
    revenue: "634,800",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=LT",
  },
  {
    id: "4",
    title: "Dò dọc",
    author: "Nguyên Lân",
    category: "Văn học",
    revenue: "634,800",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=DD",
  },
  {
    id: "5",
    title: "Đôi mắt màu ngô non",
    author: "Nguyên Lân",
    category: "Văn học",
    revenue: "634,800",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=DM",
  },
];

const transactions: Transaction[] = [
  {
    id: "t1",
    title: "Đừng lựa chọn an nhàn khi còn trẻ",
    author: "Nguyên Lân",
    qty: 1,
    status: "Mới",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=DL",
  },
  {
    id: "t2",
    title: "Tuổi 20 tôi đã sống như một bóng...",
    author: "Nguyên Lân",
    qty: 1,
    status: "Chờ sách",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=T2",
  },
  {
    id: "t3",
    title: "Người bán hàng vĩ đại nhất thế giới",
    author: "Nguyên Lân",
    qty: 1,
    status: "Đang xử lý",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=NB",
  },
  {
    id: "t4",
    title: "Bài học diệu kỳ từ chiếc xe rác",
    author: "Nguyên Lân",
    qty: 1,
    status: "Chờ xác nhận",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=BH",
  },
  {
    id: "t5",
    title: "Tình minh trong thế giới hậu tuổi thơ",
    author: "Nguyên Lân",
    qty: 1,
    status: "Thành công",
    imageUrl: "https://placehold.co/40x40/e2e8f0/64748b?text=TM",
  },
];

const orders: Order[] = [
  {
    id: "o1",
    productTitle: "Người bán hàng vĩ đại nhất thế giới",
    author: "Nguyên Lân",
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 134,
    status: "Mới",
    date: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=NB",
  },
  {
    id: "o2",
    productTitle: "Bài học diệu kỳ từ chiếc xe rác",
    author: "Nguyên Lân",
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 0,
    status: "Mới",
    date: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=BH",
  },
  {
    id: "o3",
    productTitle: "Tình minh trong thế giới hậu tuổi thơ",
    author: "Nguyên Lân",
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 0,
    status: "Đang giao",
    date: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=TM",
  },
  {
    id: "o4",
    productTitle: "Phi lý trí",
    author: "Nguyên Lân",
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 120,
    status: "Thành công",
    date: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=PL",
  },
  {
    id: "o5",
    productTitle: "Điên loạn",
    author: "Nguyên Lân",
    customer: "Jaydon Baptista",
    code: "#77123",
    price: "300C",
    qty: 0,
    status: "Thành công",
    date: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=DL",
  },
];

function StatCard({ stat }: { stat: Stat }) {
  const Icon = stat.icon;
  return (
    <Card className="p-5 shadow-sm border-0 bg-white hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="space-y-1.5">
          <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
          <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
          <p className={`text-xs font-medium ${stat.deltaColor === "green" ? "text-green-600" : "text-red-600"}`}>
            {stat.delta} <span className="text-muted-foreground font-normal">{stat.note}</span>
          </p>
        </div>
        <div className={`size-11 rounded-xl ${stat.iconBg} flex items-center justify-center`}>
          <Icon size={22} color={stat.iconColor} variant="Bold" />
        </div>
      </div>
    </Card>
  );
}

function ChartLegend() {
  return (
    <div className="flex items-center gap-4 text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <span className="size-3 rounded-full bg-[#7C0F1C]"></span> 
        <span>Doanh thu</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="size-3 rounded-full bg-[#FF9F1C]"></span> 
        <span>Doanh số Coin</span>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border">
        <p className="text-sm font-medium mb-2">{payload[0].payload.label}</p>
        <p className="text-xs text-[#7C0F1C]">
          Doanh thu: {(payload[0].value / 1000).toFixed(0)}k
        </p>
        <p className="text-xs text-[#FF9F1C]">
          Doanh số Coin: {(payload[1]?.value / 1000).toFixed(0)}k
        </p>
      </div>
    );
  }
  return null;
}

function ChartComponent({ data }: { data: ChartPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={300} className="bg-white">
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        barGap={2}
        barCategoryGap="20%"
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
        <XAxis 
          dataKey="label" 
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#94a3b8', fontSize: 12 }}
        />
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#94a3b8', fontSize: 11 }}
          tickFormatter={(value) => `${value / 1000}k`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
        <Bar 
          dataKey="revenue" 
          fill="#7C0F1C" 
          radius={[6, 6, 0, 0]}
          maxBarSize={12}
        />
        <Bar 
          dataKey="coin" 
          fill="#FF9F1C" 
          radius={[6, 6, 0, 0]}
          maxBarSize={12}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

function StatusBadge({ status }: { status: Transaction["status"] }) {
  const map: Record<Transaction["status"], { label: string; className: string }> = {
    "Mới": { label: "Mới", className: "bg-orange-50 text-orange-600 hover:bg-orange-50 border-0" },
    "Chờ sách": { label: "Chờ sách", className: "bg-amber-50 text-amber-600 hover:bg-amber-50 border-0" },
    "Đang xử lý": { label: "Đang xử lý", className: "bg-blue-50 text-blue-600 hover:bg-blue-50 border-0" },
    "Chờ xác nhận": { label: "Chờ xác nhận", className: "bg-purple-50 text-purple-600 hover:bg-purple-50 border-0" },
    "Thành công": { label: "Thành công", className: "bg-emerald-50 text-emerald-600 hover:bg-emerald-50 border-0" },
  };
  const s = map[status];
  return <Badge className={`${s.className} font-medium text-xs px-3 py-1`}>{s.label}</Badge>;
}

function OrderStatus({ status }: { status: Order["status"] }) {
  const map: Record<Order["status"], string> = {
    "Mới": "bg-orange-50 text-orange-600",
    "Đang giao": "bg-blue-50 text-blue-600",
    "Thành công": "bg-emerald-50 text-emerald-600",
  };
  return <span className={`px-3 py-1.5 rounded-lg text-xs font-medium ${map[status]}`}>{status}</span>;
}

const DashboardPage = () => {
  return (
    <div className="space-y-6 p-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {/* Chart Card */}
        <Card className="xl:col-span-2 shadow-sm border-0 bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="space-y-2">
              <CardTitle className="text-base font-semibold">Thống kê</CardTitle>
              <ChartLegend />
            </div>
            <Button variant="outline" size="sm" className="h-9 text-sm px-4 rounded-lg">
              Tuần
              <ArrowRight2 size="16" color="#800020" className="rotate-90 ml-1" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4 bg-white">
            <ChartComponent data={chartData} />
          </CardContent>
        </Card>

        {/* Right Column - Completion Card + KPI Cards */}
        <div className="space-y-4 flex justify-between flex-col">
          {/* Completion Card */}
          <Card className="shadow-sm border-0 bg-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-semibold">Giao dịch hoàn thành</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <div className="text-3xl font-bold text-gray-900">8,000</div>
                <div className="text-xs text-green-600 font-medium mt-1">
                  10% ↑ <span className="text-muted-foreground font-normal">100 tuần này</span>
                </div>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground font-medium">Tiến độ</span>
                  <span className="text-gray-900 font-semibold">8000 /11,024</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#F6E7EA] relative overflow-hidden">
                  <div className="absolute left-0 top-0 h-full rounded-full bg-[#7C0F1C] transition-all duration-500" style={{ width: `72%` }} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Small KPI cards */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="shadow-sm border-0 bg-white hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="size-10 rounded-xl bg-[#F1EDFF] flex items-center justify-center">
                  <Clock size={20} color="#7C5CFC" variant="Bold" />
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-1">
                <div className="text-2xl font-bold text-gray-900">1,120</div>
                <div className="text-xs text-muted-foreground font-medium">Đang xử lý</div>
                <div className="text-xs text-green-600 font-medium">10% ↑</div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-0 bg-white hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="size-10 rounded-xl bg-[#FFF6E9] flex items-center justify-center">
                  <DocumentText size={20} color="#FF9F1C" variant="Bold" />
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-1">
                <div className="text-2xl font-bold text-gray-900">628</div>
                <div className="text-xs text-muted-foreground font-medium">Chờ xác nhận</div>
                <div className="text-xs text-green-600 font-medium">10% ↑</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Lists */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold">Sản Phẩm Bán Chạy</CardTitle>
            <Button variant="link" size="sm" className="h-auto p-0 text-red-600 hover:text-red-700 font-medium text-sm">
              Xem tất cả <ArrowRight2 size="16" color="#800020" className="ml-1" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Sản phẩm
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">
                    Danh mục
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                    Doanh số
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bestSellers.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.imageUrl} alt={p.title} className="size-12 rounded-lg object-cover flex-shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-gray-900 truncate">{p.title}</div>
                          <div className="text-xs text-gray-500 mt-1">{p.author}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-sm text-gray-600">{p.category}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="text-sm font-medium text-gray-900">{p.revenue}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="shadow-sm bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-bold">Giao dịch</CardTitle>
            <Button variant="link" size="sm" className="h-auto p-0 text-red-600 hover:text-red-700 font-medium text-sm">
              Xem tất cả <ArrowRight2 size="16" color="#800020" className="ml-1" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Sản phẩm
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-center w-20">
                    SL
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-right w-40">
                    Trạng thái
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={t.imageUrl} alt={t.title} className="size-12 rounded-lg object-cover flex-shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-gray-900 line-clamp-1">{t.title}</div>
                          <div className="text-xs text-gray-500 mt-1">{t.author}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-sm font-medium text-gray-900">{t.qty}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <StatusBadge status={t.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Orders Table */}
      <Card className="shadow-sm bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-2">
            <BagHappy size={20} variant="Bold" color="#7C0F1C" />
            <CardTitle className="text-lg font-bold">Đơn hàng</CardTitle>
          </div>
          <Button variant="link" size="sm" className="h-auto p-0 text-red-600 hover:text-red-700 font-medium text-sm">
            Xem tất cả <ArrowRight2 size="16" color="#800020" className="ml-1" />
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent bg-muted/30 border-b border-b-gray-100">
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Sản phẩm
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Khách hàng
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Mã ĐH
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Giá
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-center w-16">
                  SL
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Ngày giao
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-24">

                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((o) => (
                <TableRow key={o.id} className="">
                  <TableCell>
                    <div className="flex items-center gap-3 min-w-[200px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={o.imageUrl} alt={o.productTitle} className="size-12 rounded-lg object-cover flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-900 line-clamp-1">{o.productTitle}</div>
                        <div className="text-xs text-gray-500 mt-1">{o.author}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">{o.customer}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-gray-900">{o.code}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-gray-900">{o.price}</span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-sm font-medium text-gray-900">{o.qty}</span>
                  </TableCell>
                  <TableCell>
                    <OrderStatus status={o.status} />
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">{o.date}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <Printer size={18} className="text-gray-600" />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <Edit2 size={18} className="text-gray-600" />
                      </button>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash size={18} className="text-red-600" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

export default DashboardPage;
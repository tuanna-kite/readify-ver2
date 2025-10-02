"use client";

import React from "react";
import { SearchNormal1, Add, Edit2, Trash, ArrowRight2, ArrowLeft2 } from "iconsax-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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

type Product = {
  id: string;
  title: string;
  author: string;
  category: string;
  code: string;
  price: string;
  quantity: number;
  status: "Còn hàng" | "Hết hàng";
  dateAdded: string;
  imageUrl: string;
};

const products: Product[] = [
  {
    id: "1",
    title: "Phi lý trí",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 134,
    status: "Còn hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=PL",
  },
  {
    id: "2",
    title: "Điên loạn",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 0,
    status: "Hết hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=DL",
  },
  {
    id: "3",
    title: "Lỗi tư duy",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 0,
    status: "Hết hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=LT",
  },
  {
    id: "4",
    title: "Dò dọc",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 120,
    status: "Còn hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=DD",
  },
  {
    id: "5",
    title: "Đôi mắt màu ngô non",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 0,
    status: "Hết hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=DM",
  },
  {
    id: "6",
    title: "Người bán hàng vĩ đại nhất thế giới",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 64,
    status: "Còn hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=NB",
  },
  {
    id: "7",
    title: "Bài học diệu kỳ từ chiếc xe rác",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 0,
    status: "Hết hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=BH",
  },
  {
    id: "8",
    title: "Tình minh trong thế giới hậu tuổi thơ",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 212,
    status: "Còn hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=TM",
  },
  {
    id: "9",
    title: "Điên loạn",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 15,
    status: "Còn hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=DL",
  },
  {
    id: "10",
    title: "Lỗi tư duy",
    author: "Nguyên Lân",
    category: "Văn học",
    code: "#77123",
    price: "300C",
    quantity: 1,
    status: "Còn hàng",
    dateAdded: "25/12/2024",
    imageUrl: "https://placehold.co/48x48/e2e8f0/64748b?text=LT",
  },
];

function ProductStatus({ status }: { status: Product["status"] }) {
  const isInStock = status === "Còn hàng";
  return (
    <span
      className={`px-3 py-1.5 rounded-xl text-xs font-medium ${
        isInStock ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
      }`}
    >
      {status}
    </span>
  );
}

function ProductDetailDialog({
  product,
  open,
  onOpenChange,
}: {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [qty, setQty] = React.useState<number>(1);

  React.useEffect(() => {
    setQty(1);
  }, [product]);

  if (!product) return null;

  const canIncrease = qty < Math.max(1, product.quantity);
  const canDecrease = qty > 1;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl rounded-2xl p-8">
        <DialogHeader>
          <DialogTitle className="text-left text-2xl font-bold text-gray-900">
            {product.title}
          </DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex items-start justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-[220px] h-[320px] md:w-[260px] md:h-[380px] rounded-xl object-cover shadow"
            />
          </div>

          <div className="space-y-5">
            <div className="text-sm text-gray-500">{product.author}</div>
            <div className="text-3xl font-semibold text-gray-900">{product.price}</div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="text-sm text-gray-600">Mã SP: <span className="font-medium text-gray-900">{product.code}</span></div>
              <div className="text-sm text-gray-600">Danh mục: <span className="font-medium text-gray-900">{product.category}</span></div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Trạng thái:</span>
              <ProductStatus status={product.status} />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Số lượng:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-lg"
                  disabled={!canDecrease}
                  onClick={() => setQty((v) => Math.max(1, v - 1))}
                >
                  −
                </Button>
                <span className="w-6 text-center font-medium">{qty}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-lg"
                  disabled={!canIncrease}
                  onClick={() => setQty((v) => (canIncrease ? v + 1 : v))}
                >
                  +
                </Button>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button className="h-11 px-6 bg-primary-600 hover:bg-[#6A0D18] text-white rounded-xl">
                Thêm vào giỏ hàng
              </Button>
              <Button variant="outline" className="h-11 px-6 rounded-xl">
                Mua ngay
              </Button>
            </div>
            <div className="pt-4">
              <div className="text-sm font-semibold text-gray-900 mb-2">Mô tả sản phẩm</div>
              <p className="text-sm leading-6 text-gray-600">
                Sách {product.title} của {product.author}. Ngày thêm: {product.dateAdded}. Số lượng còn: {product.quantity}.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const ProductsPage = () => {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<Product | null>(null);
  const router = useRouter();

  return (
    <div className="space-y-6 p-6">
      {/* Header with Breadcrumb */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Danh Sách Sản Phẩm</h1>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <ArrowRight2 size="16" color="#6B7280" />
          <span>Sản phẩm</span>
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
          <Button onClick={() => router.push('/create-product')} className="h-11 px-6 bg-primary-600 hover:bg-[#6A0D18] text-white rounded-xl">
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
                  Sản phẩm
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Danh mục
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Mã SP
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Giá
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-center">
                  SL
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Ngày thêm
                </TableHead>
                <TableHead className="text-xs font-semibold text-gray-500 uppercase tracking-wider w-24"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow
                  key={product.id}
                  onClick={() => {
                    setSelected(product);
                    setOpen(true);
                  }}
                  className="cursor-pointer"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-[28px] h-[42px] rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-900 line-clamp-1">
                          {product.title}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{product.author}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">{product.category}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-gray-900">{product.code}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-gray-900">{product.price}</span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-sm font-medium text-gray-900">{product.quantity}</span>
                  </TableCell>
                  <TableCell>
                    <ProductStatus status={product.status} />
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">{product.dateAdded}</span>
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
      <ProductDetailDialog product={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default ProductsPage;
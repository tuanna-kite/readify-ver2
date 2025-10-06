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
import API_CLIENT from "@/lib/apis/api-client";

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

const useProducts = () => {
  const [loading, setLoading] = React.useState(true);
  const [items, setItems] = React.useState<Product[]>([]);
  const [page, setPage] = React.useState(1);
  const [limit] = React.useState(10);
  const [total, setTotal] = React.useState(0);

  const fetchData = React.useCallback(async () => {
    try {
      setLoading(true);
      const res: any = await API_CLIENT.get("/admin/products/paginate", {
        params: { page, limit },
      });
      const data = res?.data || res; // handle either shape
      const list = (data?.items || []).map((p: any) => ({
        id: p.id,
        title: p.name,
        author: p.author?.name || "-",
        category: (p.categories && p.categories[0]?.name) || "-",
        code: p.code || p.sku || "-",
        price: `${p.price ?? 0}`,
        quantity: p.stock ?? 0,
        status: (p.stock ?? 0) > 0 ? "Còn hàng" : "Hết hàng",
        dateAdded: p.createdAt ? new Date(p.createdAt).toLocaleDateString("vi-VN") : "",
        imageUrl: p.thumbnail || "https://placehold.co/48x48/e2e8f0/64748b?text=BK",
      }));
      setItems(list);
      setTotal(data?.total ?? list.length);
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { items, loading, page, setPage, limit, total };
};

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


const ProductsPage = () => {
  const router = useRouter();
  const { items, loading, page, setPage, limit, total } = useProducts();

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
              {items.map((product) => (
                <TableRow
                  key={product.id}
                  onClick={() => router.push(`/products/${product.id}`)}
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
          <span className="text-sm text-gray-600">{(page-1)*limit+1}-{Math.min(page*limit, total)} of {total}</span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-9 w-9 p-0 rounded-lg border-0"
              onClick={() => setPage(Math.max(1, page-1))}
            >
              <ArrowLeft2 size="16" color="#1F2A37" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-9 w-9 p-0 rounded-lg border-0"
              onClick={() => setPage(page+1)}
            >
              <ArrowRight2 size="16" color="#1F2A37" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProductsPage;
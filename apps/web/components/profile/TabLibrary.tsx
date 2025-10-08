"use client";
import React, { useEffect, useState } from "react";
import { ExtentProduct, IProduct, useProducts } from "@/hooks/useProduct";
import { useReadProgress } from "@/hooks/useReadProgress";
import ImageBook from "@/components/common/ImageBook";
import { useOrders } from "@/hooks/useOrders";
import { useRouter } from "next/navigation";
import { Routes } from "@/lib/routes/routes";
import LoadingScreen from "@/app/Loading";

const tabs = [
  { id: "reading", label: "Thư viện của bạn" },
  // { id: 'purchased', label: 'Sách đã mua' },
  // { id: "favorites", label: "Yêu thích" },
];

export default function TabLibrary() {
  const [activeTab, setActiveTab] = useState("reading");
  const [listBook, setListBook] = useState<ExtentProduct[]>([]);
  const [params, setParams] = useState({
    page: 1,
    limit: 12,
  });

  const router = useRouter();

  const { refetch: favoritesRefetch, isLoading } = useProducts().getFavorite(
    params,
    {
      enabled: false,
    },
  );

  const handleNavigateDetail = (slug: string) => {
    router.push(Routes.detailSlug(slug));
  };

  useEffect(() => {
    favoritesRefetch()
      .then((res) => setListBook(res.data?.items ?? []))
      .catch(() => {
        setListBook([]);
      });
  }, [activeTab]);

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="">
      <div className="flex space-x-6 border-b border-gray-300 text-lg font-semibold pb-4 text-primary-600">
        THƯ VIỆN CỦA BẠN
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-6">
        {listBook.map((book) => (
          <div
            key={book.id}
            className="text-center cursor-pointer"
            onClick={() => handleNavigateDetail(book.product.slug)}
          >
            <ImageBook
              url={book?.product?.thumbnail}
              className="w-full h-full"
            />
            <p className="mt-2 text-sm font-semibold">{book?.product.name}</p>
            <p className="text-xs text-gray-500">{book.product.author?.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

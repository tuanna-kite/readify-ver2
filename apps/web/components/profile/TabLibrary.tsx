'use client'
import React, { useEffect, useState } from 'react';
import { ExtentProduct, IProduct, useProducts } from '@/hooks/useProduct';
import { useReadProgress } from '@/hooks/useReadProgress';
import ImageBook from '@/components/common/ImageBook';
import { useOrders } from '@/hooks/useOrders';
import { useRouter } from 'next/navigation';
import { Routes } from '@/lib/routes/routes';

const tabs = [
  { id: 'reading', label: 'Đang đọc' },
  { id: 'purchased', label: 'Sách đã mua' },
  { id: 'favorites', label: 'Yêu thích' },
];

export default function TabLibrary() {
  const [activeTab, setActiveTab] = useState('reading');
  const [listBook, setListBook] = useState<ExtentProduct[]>([]);
  const [params, setParams] = useState({
    page: 1,
    limit: 12,
  })

  const router = useRouter();

  const {refetch: favoritesRefetch} = useProducts().getFavorite(params, {
    enabled: false
  });

  const {refetch: readingRefetch} = useReadProgress().getRead(params, {
    enabled: false
  })

  const {refetch: orderRefetch} = useOrders().getOrderItems(params, {
    enabled: false
  })

  const handleNavigateDetail = (slug: string) => {
    router.push(Routes.detailSlug(slug))
  }

  useEffect(() => {
    switch (activeTab) {
      case 'reading':
        // Fetch reading books
        readingRefetch().then((res) => setListBook(res?.data?.items ?? [])).catch(() => {
          setListBook([])
        })
        break;
      case 'purchased':
        // Fetch purchased books
        orderRefetch().then((res) => {
          setListBook(res.data?.items ?? [])
        }).catch(() => {
          setListBook([])
        })
        break;
      case 'favorites':
        // Fetch favorite books
        favoritesRefetch().then((res) => setListBook(res.data?.items ?? [])).catch(() => {
          setListBook([])
        })
        break;
      default:
        favoritesRefetch().then((res) => setListBook(res.data?.items ?? [])).catch(() => {
          setListBook([])
        })
        break;
    }
  }, [activeTab]);

  console.log("listBook---", listBook);

  return (
    <div className="">
      <div className="flex space-x-6 border-b border-gray-300 text-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-2 border-b-2 transition-all duration-200 ${
              activeTab === tab.id ? 'border-black font-semibold' : 'border-transparent text-gray-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-6">
        {listBook.map((book) => (
          <div key={book.id} className="text-center cursor-pointer" onClick={() => handleNavigateDetail(book.product.slug)}>
            <ImageBook url={book?.product?.thumbnail} className="w-full h-full"/>
            <p className="mt-2 text-sm font-semibold">{book?.product.name}</p>
            <p className="text-xs text-gray-500">{book.product.author?.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

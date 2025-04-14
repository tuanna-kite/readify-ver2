"use client";

import React from "react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import BookCard from "@/components/common/BookItem";
import { useQueryClient } from "@tanstack/react-query";
import { CATEGORY_QUERY_KEY } from "@/lib/apis/utils/query-key";
import { IRequestProduct, useProducts } from "@/hooks/useProduct";
import { ELabel } from "@/lib/apis/interfaces";
import { useRouter, useSearchParams } from "next/navigation";
import { useCategory } from "@/hooks/useCategory";
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

function ExclusiveContent() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [categoryId, setCategoryId] = React.useState<string | undefined>(searchParams.get('category') || undefined);

  const params: IRequestProduct = {
    page: 1,
    limit: 10,
    categoryId,
  };

  const { data, isLoading } = useProducts().getExclusive(params);
  const booksData = data?.items || [];

  const { data: categoriesData } = useCategory().getCategories({
    page: 1,
    limit: 10,
  });

  const categoriesList = categoriesData?.items || [];

  const handleToggleCategories = (id: string) => {
    setCategoryId(id);
    const newSearchParams = new URLSearchParams(searchParams.toString());
    if (id) {
      newSearchParams.set('category', id);
    } else {
      newSearchParams.delete('category');
    }
    router.push(`?${newSearchParams.toString()}`);
  };

  const handleNavigateToList = () => {
    router.push(`/list?label=${ELabel.exclusive}`);
  };

  console.log(categoryId);

  return (
    <div className="md:py-16 my-6">
      <div className="flex flex-col md:flex-row md:items-center md:gap-12 gap-2">
        <div className="flex-shrink-0 flex md:flex-row flex-col md:gap-12">
          <span className="md:text-4xl text-2xl text-primary">12,000+</span>
          <span className="md:text-5xl text-3xl flex flex-row md:flex-col gap-2">
            <div>Nội Dung</div>
            <div className="font-bold">Độc Quyền</div>
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="flex gap-4">
              <ToggleGroup
                type="single"
                value={categoryId}
                onValueChange={handleToggleCategories}
                variant="outline"
                className="flex gap-4"
              >
                {categoriesList.map((item) => (
                  <ToggleGroupItem
                    key={item.id}
                    value={item.id}
                    variant="outline"
                    className="whitespace-nowrap rounded-full flex items-center justify-center px-6 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    {item.name}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>
        </div>
      </div>
      <div className="md:py-12 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {booksData.map((book) => (
            <BookCard key={book.id} data={book} />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <button
            onClick={handleNavigateToList}
            className="flex items-center justify-center px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Xem thêm
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExclusiveContent;

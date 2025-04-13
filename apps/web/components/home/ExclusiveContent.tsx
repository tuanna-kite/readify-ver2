"use client";

import React from "react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Toggle } from "@/components/ui/toggle";
import BookCard from "@/components/common/BookItem";
import { useQueryClient } from '@tanstack/react-query';
import { CATEGORY_QUERY_KEY } from '@/lib/apis/utils/query-key';
import { IRequestProduct, useProducts } from '@/hooks/useProduct';
import { ELabel } from '@/lib/apis/interfaces';
import { useRouter } from 'next/navigation';


function ExclusiveContent() {
  const queryClient = useQueryClient()
  const router = useRouter()

  const params: IRequestProduct = {
    page: 1,
    limit: 10,
    label: ELabel.exclusive
  };

  const { data, isLoading } = useProducts().getProducts(params);
  const booksData = data?.items || [];

const handleNavigateToList = () => {
  router.push(`/list?label=${ELabel.exclusive}`)
}

  const datClick = queryClient.getQueryData([CATEGORY_QUERY_KEY.categories])

  // @ts-ignore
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
          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            freeMode={true}
            loop={false}
            breakpoints={{
              640: {
                slidesPerView: 1.5
              },
              1024: {
                slidesPerView: 4.5
              },
            }}
            pagination={{
              clickable: true,
            }}
            modules={[FreeMode]}
            className="mySwiper"
          >
            {/*{*/}
            {/*  dataC.map((item) => (*/}
            {/*    <SwiperSlide key={item.id}>*/}
            {/*      <Toggle className="w-full rounded-full flex items-center justify-center px-6 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50">*/}
            {/*        {item.title}*/}
            {/*      </Toggle>*/}
            {/*    </SwiperSlide>*/}
            {/*  ))*/}
            {/*}*/}
          </Swiper>
        </div>
      </div>
      <div className="md:py-12 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {booksData.map((book) => (
            <BookCard
              key={book.id}
              data={book}
            />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <button onClick={handleNavigateToList} className="flex items-center justify-center px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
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

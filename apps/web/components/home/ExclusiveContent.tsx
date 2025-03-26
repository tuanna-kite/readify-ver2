"use client";

import React from "react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Toggle } from "@/components/ui/toggle";
import BookCard from "@/components/common/BookItem";
import { bookDatas } from "@/ultils/dataBook";


const datClick = [
  {
    id: 1,
    title: "Tài chính",
  },
  {
    id: 2,
    title: "Tâm lý",
  },
  {
    id: 3,
    title: "Ngôn tình",
  },
  {
    id: 4,
    title: "Trinh thám",
  },
  {
    id: 5,
    title: "Sách thiếu nhi",
  },
  {
    id: 6,
    title: "Sức khoẻ",
  },
  {
    id: 7,
    title: "Làm đẹp",
  }
]

function ExclusiveContent() {
  // @ts-ignore
  return (
    <div className="py-16">
      <div className="flex gap-12">
        <div className="text-4xl text-primary">12,000+</div>
        <div className="text-5xl">
          <div>Nội Dung</div>
          <div className="font-bold">Độc Quyền</div>
        </div>
        <div className="w-[750px]">
          <Swiper
            slidesPerView={3}
            spaceBetween={30}
            freeMode={true}
            loop={false}
            pagination={{
              clickable: true,
            }}
            modules={[FreeMode]}
            className="mySwiper"
          >
            {
              datClick.map((item) => (
                <SwiperSlide key={item.id}>
                  <Toggle className="w-full rounded-full flex items-center justify-center px-6 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50">
                    {item.title}
                  </Toggle>
                </SwiperSlide>
              ))
            }
          </Swiper>
        </div>
      </div>
      <div className="py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {bookDatas.map((book) => (
            <BookCard
              key={book.id}
              title={book.title}
              author={book.author}
              coverImage={book.coverImage}
              originalPrice={book.originalPrice}
              salePrice={book.salePrice}
              label="HOT"
            />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <button className="flex items-center justify-center px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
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

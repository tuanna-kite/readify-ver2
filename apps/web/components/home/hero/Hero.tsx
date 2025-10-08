"use client";

import React from "react";
import BookCarousel from "@/components/home/hero/BookCarousel";
import { IRequestProduct, useProducts } from "@/hooks/useProduct";
import { ELabel } from "@/lib/apis/interfaces";

function Hero() {
  const params: IRequestProduct = {
    page: 1,
    limit: 6,
    label: ELabel.new,
  };

  const { data, isLoading } = useProducts().getProducts(params);
  const booksData = data?.items || [];
  const imagesBooksCarousel = booksData.map((book) => book.thumbnail || "");

  return (
    <div className="relative md:pt-[120px] lg:pt-[200px] pt-20 bg-primary-700">
      <div className="p-6 md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto lg:gap-12 flex flex-col md:flex-row justify-between items-center">
        {/* Left Content */}
        <div className="w-full md:w-1/2 xl:w-2/5 px-4 xl:px-0 text-center lg:text-left space-y-4">
          <h1 className="text-3xl md:text-[48px] lg:text-6xl font-semibold leading-tight text-white">
            Thư Viện Sách Điện Tử
          </h1>
          <p className="my-2 text-xl text-white">
            Top 1 thư viện Sách điện tử tại Việt Nam
          </p>
          <p className="text-xl text-white/60">
            Với 12,000+ nội dung Sách điện tử có bản quyền với đa dạng nội dung
            phong phú.
          </p>
        </div>

        {/* Book Carousel */}
        <BookCarousel content={[...booksData, ...booksData]} />
      </div>

      {/* Gradient Background Layers */}
      <div className="absolute bottom-[-20px] w-full flex flex-col">
        {/*<div className="h-10 bg-gradient-to-b from-primary-600 to-primary-700"></div>*/}
        <div
          className="h-12"
          style={{
            background:
              "linear-gradient(180deg, var(--primary-700, #500) 0%, var(--primary-600, #800020) 100%)",
          }}
        ></div>
        <div
          className="h-4"
          style={{
            background:
              "linear-gradient(180deg, var(--primary-600, #800020) 0%, var(--primary-700, #500) 100%)",
          }}
        ></div>
      </div>
    </div>
  );
}

export default Hero;

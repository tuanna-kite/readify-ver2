"use client";

import React from "react";
import BookCarousel from "@/components/home/hero/BookCarousel";
import { IRequestProduct, useProducts } from '@/hooks/useProduct';
import { ELabel } from '@/lib/apis/interfaces';

function Hero() {

  const params: IRequestProduct = {
    page: 1,
    limit: 6,
    label: ELabel.new,
  };

  const { data, isLoading } = useProducts().getProducts(params);
  const booksData = data?.items || [];
  const imagesBooksCarousel = booksData.map((book) => book.thumbnail || '');

  return (
    <div className="relative md:pt-[120px] lg:pt-[200px] pt-20 bg-primary-100">
      <div className="p-6 md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto lg:gap-12 flex flex-col md:flex-row justify-between items-center">
        {/* Left Content */}
        <div className="w-full md:w-1/2 xl:w-2/5 px-4 xl:px-0 text-center lg:text-left space-y-4">
          <h1 className="text-3xl md:text-[48px] lg:text-6xl font-semibold leading-tight">
            Thư Viện Sách Điện Tử
          </h1>
          <p className="my-2 text-xl text-gray-700">
            Top 1 thư viện Sách điện tử tại Việt Nam
          </p>
          <p className="text-xl text-text-secondary">
            Với 12,000+ nội dung Sách điện tử có bản quyền với đa dạng nội dung
            phong phú.
          </p>
        </div>

        {/* Book Carousel */}
        <BookCarousel
          images={[...imagesBooksCarousel,...imagesBooksCarousel]}
        />
      </div>

      {/* Gradient Background Layers */}
      <div className="absolute bottom-[-20px] w-full flex flex-col">
        <div className="h-10 bg-gradient-to-b from-[#E0DBCD] to-[#ECE5DD]"></div>
        <div className="h-4 bg-gradient-to-b from-[#FEFAF1] to-[#EFECE5]"></div>
        <div className="h-12" style={{
          background: 'linear-gradient(180deg, rgba(207,207,207,1) 0%, rgba(255,255,255,1) 100%)'
        }}></div>
      </div>
    </div>
  );
}

export default Hero;

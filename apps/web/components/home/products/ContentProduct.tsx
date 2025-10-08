"use client";
import React, { useState } from "react";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import BookCard from "@/components/common/BookItem";
import { IProduct, IRequestProduct, useProducts } from "@/hooks/useProduct";
import LoadingScreen from "@/app/Loading";

interface ContentProductProps {
  category: string;
}

function ContentProduct({ category }: ContentProductProps) {
  const request: IRequestProduct = {
    page: 1,
    limit: 12,
    categoryId: category,
  };

  const books = useProducts().getByCategory(category);

  if (books.isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <div className="w-full">
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full py-10"
        >
          <CarouselContent className="">
            <CarouselItem
              key={request.page}
              className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
            >
              {(books.data ?? []).map((item) => (
                <BookCard key={item.id} data={item} />
              ))}
            </CarouselItem>
          </CarouselContent>
          {/*<CarouselPrevious*/}
          {/*  disabled={!metaData?.hasPreviousPage}*/}
          {/*  className=" rounded-lg left-[calc(50%-4rem)] border-0 top-[calc(100%+28px)]"*/}
          {/*/>*/}
          {/*<CarouselNext*/}
          {/*  disabled={!metaData?.hasNextPage}*/}
          {/*  className="rounded-lg right-[calc(50%-4rem)] border-0 top-[calc(100%+28px)]"*/}
          {/*/>*/}
        </Carousel>
        {/*<div className="mt-4 text-center text-base">*/}
        {/*  {request.page} / {metaData?.totalPages}*/}
        {/*</div>*/}
      </div>
    </>
  );
}

export default ContentProduct;

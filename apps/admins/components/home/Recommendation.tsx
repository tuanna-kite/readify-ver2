"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import BookCard from "@/components/common/BookItem";
import { IRequestProduct, useProducts } from "@/hooks/useProduct";
import { ELabel } from "@/lib/apis/interfaces";
import { useRouter } from 'next/navigation';

function Recommendation() {
  const router = useRouter();

  const params: IRequestProduct = {
    page: 1,
    limit: 10,
  };

  const { data, isLoading } = useProducts().getRecommended(params);
  const booksData = data?.items || [];

  const handleNavigateToList = () => {
    router.push(`/list?label=${ELabel.recommended}`)
  }

  return (
    <div className="md:py-16 py-8">
      <div className="flex justify-between items-center text-4xl">
        <div className="md:text-4xl text-2xl">
          <label>Readify </label>
          <label className="font-bold">Đề Xuất </label>
        </div>
        <Button onClick={handleNavigateToList}  variant="ghost" className="flex items-center gap-1">
          <label className="font-semibold text-base ">Xem thêm</label>
          <MoveRight />
        </Button>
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
      </div>
    </div>
  );
}

export default Recommendation;

"use client";

import React from "react";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import BookCard from "@/components/common/BookItem";
import { IRequestProduct, useProducts } from "@/hooks/useProduct";
import { ELabel } from "@/lib/apis/interfaces";
import { useRouter } from "next/navigation";

function NewReleases() {
  const router = useRouter();
  const params: IRequestProduct = {
    page: 1,
    limit: 10,
    label: ELabel.new,
  };

  const { data, isLoading } = useProducts().getProducts(params);
  const booksData = data?.items || [];

  const handleNavigateToList = () => {
    router.push(`/list?label=${ELabel.new}`);
  };

  return (
    <div className="md:py-16 py-8">
      <div className="flex justify-between items-center text-4xl">
        <div className="text-2xl md:text-4xl">
          <label className="font-bold">Mới </label>
          <label>Cập Nhật</label>
        </div>
        <Button
          onClick={handleNavigateToList}
          variant="ghost"
          className="flex items-center gap-1"
        >
          <label className="font-semibold text-base ">Xem thêm</label>
          <MoveRight />
        </Button>
      </div>
      <div className="md:py-12 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {booksData.map((book) => (
            <BookCard key={book.id} data={book} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewReleases;

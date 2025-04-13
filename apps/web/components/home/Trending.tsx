"use client";

import React from "react";
import BookCard from "../common/BookItem";
import { IRequestProduct, useProducts } from '@/hooks/useProduct';
import { ELabel } from '@/lib/apis/interfaces';
import { useRouter } from 'next/navigation';

function Trending() {
  const router = useRouter();

  const params: IRequestProduct = {
    page: 1,
    limit: 10,
    label: ELabel.trending
  };

  const { data, isLoading } = useProducts().getProducts(params);
  const books = data?.items || [];

  const handleNavigateToList = () => {
    router.push(`/list?label=${ELabel.trending}`)
  }


  return (
    <div className="md:py-16 py-8">
      <div className="md:text-4xl text-2xl">Ebook{" "}<span className="font-bold">Thịnh hành</span></div>
      <div className="px-4 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
          {books.map(book => (
            <BookCard
              key={book.id}
              data={book}
            />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <button onClick={handleNavigateToList}  className="flex items-center justify-center px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            Xem thêm
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Trending;

'use client'
import React from "react";
import BookSale from '@/components/flash-sale/BookSale';
import { useProducts } from '@/hooks/useProduct';
function ListFlashSale() {
  const {data: dataFlashSale} = useProducts().getFlashSale();

  return (
      <div className="px-3 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {dataFlashSale?.map(book => (
            <BookSale
              key={book.id}
              data={book}
            />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <button className="flex items-center justify-center px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            Xem thêm
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
  );
}

export default ListFlashSale;

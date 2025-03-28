import React from "react";
import { MoveRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { bookDatas } from '@/ultils/dataBook';
import BookCard from '@/components/common/BookItem';

function NewReleases() {
  return <div className="md:py-16 py-8">
    <div className="flex justify-between items-center text-4xl">
      <div className="text-2xl md:text-4xl">
        <label className="font-bold">Mới{" "}</label>
        <label>Cập Nhật</label>
      </div>
      <Button variant="ghost" className="flex items-center gap-1">
        <label className="font-semibold text-base ">Xem thêm</label>
        <MoveRight />
      </Button>
    </div>
    <div className="md:py-12 py-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
        {bookDatas.map(book => (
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
    </div>
  </div>;
}

export default NewReleases;

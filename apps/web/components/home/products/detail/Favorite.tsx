import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowDown2, Edit } from 'iconsax-react';
import { Progress } from "@/components/ui/progress";
import { Rating } from 'react-simple-star-rating';
import Image from 'next/image';
import { bookDatas } from '@/ultils/dataBook';
import BookCard from '@/components/common/BookItem';

const Favorite = () => {

  const datas = [
    {
      id: 1,
      title: "Mười năm tuổi hai mươi",
      author: "Author",
      coverImage: "/images/books/book2.jpeg",
      originalPrice: "199.000đ",
      salePrice: "99.000đ"
    },
    {
      id: 2,
      title: "Đam mê không để làm cảnh",
      author: "Author",
      coverImage: "/images/books/book2.jpeg",
      originalPrice: "199.000đ",
      salePrice: "99.000đ"
    },
    {
      id: 3,
      title: "Content và nghệ thuật",
      author: "Author",
      coverImage: "/images/books/book2.jpeg",
      originalPrice: "199.000đ",
      salePrice: "99.000đ"
    },
    {
      id: 4,
      title: "Yêu sao cho đúng - Sống sao cho trọn",
      author: "Author",
      coverImage: "/images/books/book2.jpeg",
      originalPrice: "199.000đ",
      salePrice: "99.000đ"
    },

    {
      id: 4,
      title: "Yêu sao cho đúng - Sống sao cho trọn",
      author: "Author",
      coverImage: "/images/books/book2.jpeg",
      originalPrice: "199.000đ",
      salePrice: "99.000đ"
    },

    {
      id: 4,
      title: "Yêu sao cho đúng - Sống sao cho trọn",
      author: "Author",
      coverImage: "/images/books/book2.jpeg",
      originalPrice: "199.000đ",
      salePrice: "99.000đ"
    }
  ];


  return (
    <div className="py-14">
      <div className="text-3xl font-semibold">Có thể bạn thích</div>
      <div className="pt-10 grid grid-cols-6 gap-8">
        {datas.map(book => (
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
  )
}

export default Favorite
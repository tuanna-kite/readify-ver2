import React, { Dispatch, SetStateAction } from 'react';
import { isMobile } from '@/ultils';
import CheckoutStepOneMobile from '@/components/checkout/CheckoutStepOne/mobile/mobile';
import CheckoutStepOneDesktop from 'components/checkout/CheckoutStepOne/desktop';
import BookCard from '@/components/common/BookItem';

interface ICheckoutStepOneProps {
  setStep: Dispatch<SetStateAction<number>>
}

const books = [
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
    id: 5,
    title: "Gió xuân rực rỡ",
    author: "Author",
    coverImage: "/images/books/book2.jpeg",
    originalPrice: "199.000đ",
    salePrice: "99.000đ"
  },
  {
    id: 6,
    title: "Chạy trốn không khỏi nắng",
    author: "Author",
    coverImage: "/images/books/book2.jpeg",
    originalPrice: "199.000đ",
    salePrice: "99.000đ"
  },
  {
    id: 7,
    title: "Voi to ốc bằng quả nho",
    author: "Author",
    coverImage: "/images/books/book2.jpeg",
    originalPrice: "199.000đ",
    salePrice: "99.000đ"
  },
  {
    id: 8,
    title: "Đường triều quỷ sự lục",
    author: "Author",
    coverImage: "/images/books/book2.jpeg",
    originalPrice: "199.000đ",
    salePrice: "99.000đ"
  }
];

export default function CheckoutStepOne({setStep}: ICheckoutStepOneProps) {
  return (
    <div className="w-full">
      <div>{isMobile() ? <CheckoutStepOneMobile setStep={setStep} /> : <CheckoutStepOneDesktop setStep={setStep} />}</div>
      <div className={isMobile() ? 'px-[24px] pt-10' : 'px-[5%] pt-20'}>
        <div className="text-xl md:text-4xl">Khách hàng khác đã mua</div>
        <div className="px-4 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-8">
            {books.map(book => (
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
      </div>
    </div>
  )
}

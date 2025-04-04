import React from "react";
import BookCard from "../common/BookItem";

function Trending() {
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
  return (
    <div className="md:py-16 py-8">
      <div className="md:text-4xl text-2xl">Ebook{" "}<span className="font-bold">Thịnh hành</span></div>
      <div className="px-4 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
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
        <div className="flex justify-center mt-8">
          <button className="flex items-center justify-center px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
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

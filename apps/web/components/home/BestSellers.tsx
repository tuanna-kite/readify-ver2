// components/BookCarousel.tsx
"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Định nghĩa kiểu dữ liệu cho sách
type Book = {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  link: string;
};

export default function BestSellers() {
  // Dữ liệu sách mẫu dựa trên hình ảnh
  const books: Book[] = [
    {
      id: "1",
      title: "Chồng yêu khó chiều",
      author: "Cửu Khanh Quân",
      coverUrl: "/books/chong-yeu-kho-chieu.jpg",
      link: "/books/chong-yeu-kho-chieu",
    },
    {
      id: "2",
      title: "Gió xuân rực rỡ",
      author: "Nguyệt Sơ Giáo...",
      coverUrl: "/books/gio-xuan-ruc-ro.jpg",
      link: "/books/gio-xuan-ruc-ro",
    },
    {
      id: "3",
      title: "Mười năm tuổi hai mươi",
      author: "Cao Mai Vân",
      coverUrl: "/books/muoi-nam-tuoi-hai-muoi.jpg",
      link: "/books/muoi-nam-tuoi-hai-muoi",
    },
    {
      id: "4",
      title: "Giảm cân vì yêu",
      author: "Cố Khanh Thần",
      coverUrl: "/books/giam-can-vi-yeu.jpg",
      link: "/books/giam-can-vi-yeu",
    },
    {
      id: "5",
      title: "Sách mẫu 5",
      author: "Tác giả 5",
      coverUrl: "/books/sample-5.jpg",
      link: "/books/sample-5",
    },
    {
      id: "6",
      title: "Sách mẫu 6",
      author: "Tác giả 6",
      coverUrl: "/books/sample-6.jpg",
      link: "/books/sample-6",
    },
  ];

  // State để theo dõi index hiện tại của carousel
  const [currentIndex, setCurrentIndex] = React.useState(0);
  // Số lượng sách hiển thị cùng lúc (responsive)
  const [itemsPerPage, setItemsPerPage] = React.useState(4);

  // Cập nhật số lượng sách hiển thị dựa trên kích thước màn hình
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 768) {
        setItemsPerPage(2);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(3);
      } else {
        setItemsPerPage(4);
      }
    };

    // Set initial value
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Hàm điều hướng
  const next = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + itemsPerPage >= books.length
        ? 0
        : prevIndex + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0
        ? Math.max(0, books.length - itemsPerPage)
        : prevIndex - 1
    );
  };

  // Lấy sách hiển thị hiện tại
  const currentBooks = React.useMemo(() => {
    return books.slice(currentIndex, currentIndex + itemsPerPage);
  }, [currentIndex, itemsPerPage, books]);

  return (
    <div className="w-full max-w-6xl mx-auto p-4 mt-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-amber-700">
          Best <span className="block sm:inline">Seller</span>
        </h2>
        <div className="flex space-x-2">
          <Button
            onClick={prev}
            variant="outline"
            size="icon"
            className="rounded-full w-10 h-10 bg-gray-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            onClick={next}
            variant="outline"
            size="icon"
            className="rounded-full w-10 h-10 bg-gray-100"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {currentBooks.map((book) => (
          <Link href={book.link} key={book.id} className="group">
            <Card className="overflow-hidden border-0 shadow-md transition-all duration-300 group-hover:shadow-lg">
              <div className="relative aspect-[3/4] w-full">
                {/* Sử dụng placeholder image vì không có URL thực */}
                <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                <Image
                  src={`/api/placeholder/240/320`}
                  alt={book.title}
                  fill
                  className="object-cover rounded-t-md"
                  priority
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-1 line-clamp-2 group-hover:text-blue-600">
                  {book.title}
                </h3>
                <p className="text-gray-500 text-sm">{book.author}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
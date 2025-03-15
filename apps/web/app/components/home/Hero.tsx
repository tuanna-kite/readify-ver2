import React from "react";
import BookCarousel from "@/components/ui/book-cover/BookCover";

function Hero() {
  return (
    <div className="relative pt-[200px] bg-primary-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left Content */}
        <div className="w-full px-4 md:px-8 xl:px-0 text-center lg:text-left md:w-2/5 max-w-[400px] space-y-4">
          <h1 className="text-5xl md:text-6xl font-semibold leading-tight">
            Thư Viện Sách Điện Tử
          </h1>
          <p className="text-xl text-gray-700">
            Top 1 thư viện Sách điện tử tại Việt Nam
          </p>
          <p className="text-xl text-text-secondary">
            Với 12,000+ nội dung Sách điện tử có bản quyền với đa dạng nội dung
            phong phú.
          </p>
        </div>

        {/* Book Carousel */}
        <BookCarousel
          images={[
            "/images/books/book1.jpeg",
            "/images/books/book2.jpeg",
            "/images/books/book3.png",
            "/images/books/book1.jpeg",
            "/images/books/book2.jpeg",
            "/images/books/book3.png",
          ]}
        />
      </div>

      {/* Gradient Background Layers */}
      <div className="absolute bottom-[-60px] w-full flex flex-col">
        <div className="h-10 bg-gradient-to-b from-[#E0DBCD] to-[#ECE5DD]"></div>
        <div className="h-4 bg-gradient-to-b from-[#FEFAF1] to-[#EFECE5]"></div>
        <div className="h-4 bg-gradient-to-b from-black/20 to-black/0"></div>
      </div>
    </div>
  );
}

export default Hero;

"use client";

import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

interface Book {
  id: number;
  cover: string;
  title: string;
  author: string;
}

const books: Book[] = [
  {
    id: 1,
    cover: "/images/books/book1.jpeg",
    title: "Chồng yêu khó chiều",
    author: "Cửu Khanh Quân"
  },
  {
    id: 2,
    cover: "/images/books/book2.jpeg",
    title: "Gió xuân rực rỡ",
    author: "Nguyệt Sa Giáo..."
  },
  {
    id: 3,
    cover: "/images/books/book3.png",
    title: "Mười năm tuổi hai mươi",
    author: "Cao Mai Vân"
  },
  {
    id: 4,
    cover: "/images/books/book2.jpeg",
    title: "Giam cầm vì yêu",
    author: "Cố Khanh Thần"
  },
  // Add more books as needed
];

const BestSellers = () => {
  return (
    <div className="mt-20">
      <div className="flex max-w-7xl mx-auto">
        <div>
          <p className="font-bold text-primary text-4xl">Best</p>
          <br />
          <p className="text-4xl text-primary">Seller</p>
        </div>
        <div className="flex-1">
          <Carousel
            opts={{
              align: "start",
            }}
            className="w-full max-w-sm"
          >
            <CarouselContent>
              {books.map((_, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="flex items-center">
                    <Image src={_.cover} height={180} width={120} alt={_.title} className="rounded-[10px]" />
                    <div>
                      <div className="text-lg font-semibold">{_.title}</div>
                      <div className="text-sm font-normal text-text-secondary"></div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default BestSellers;
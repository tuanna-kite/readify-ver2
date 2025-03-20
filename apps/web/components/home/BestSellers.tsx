"use client";

import React from "react";
import Image from "next/image";
import {
  Carousel, CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, MoveRight } from 'lucide-react';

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
  {
    id: 4,
    cover: "/images/books/book2.jpeg",
    title: "Giam cầm vì yêu",
    author: "Cố Khanh Thần"
  },
  {
    id: 4,
    cover: "/images/books/book2.jpeg",
    title: "Giam cầm vì yêu",
    author: "Cố Khanh Thần"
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
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);


  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="mt-20">
      <div className="flex">
        <div className="mr-4 mt-4">
          <div className="font-bold text-primary text-4xl">Best</div>
          <div className="text-4xl text-primary">Seller</div>
        </div>
        <div className="flex-1">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent>
              {books.map((_, index) => (
                <CarouselItem key={index} className="sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <div className="flex items-center">
                    <Image src={_.cover} height={180} width={120} alt={_.title} className="rounded-[10px]" />
                    <div className="px-4">
                      <div className="text-lg font-semibold">{_.title}</div>
                      <div className="text-sm font-normal text-text-secondary">{_.author}</div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="bg-[#F4F4F5] rounded-lg top-[calc(100%+0.5rem)] translate-y-[-50px] left-[-100px]" />
            <CarouselNext
              className="bg-[#F4F4F5] rounded-lg top-[calc(100%+0.5rem)] translate-y-[-50px] left-[-90px] translate-x-full flex items-center justify-center" />
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default BestSellers;
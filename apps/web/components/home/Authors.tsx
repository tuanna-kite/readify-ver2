"use client";

import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MoveRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

function Authors() {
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

  const profiles = [
    {
      id: 1,
      name: "Jocelyn Vetrovs",
      image: "/images/books/book1.jpeg", // Replace with your images
    },
    {
      id: 2,
      name: "Cristofer Gouse",
      image: "/images/books/book1.jpeg",
    },
    {
      id: 3,
      name: "Adison Saris",
      image: "/images/books/book1.jpeg",
    },
    {
      id: 4,
      name: "Kaylynn Lipshutz",
      image: "/images/books/book1.jpeg",
    },
    {
      id: 5,
      name: "Hanna Baptista",
      image: "/images/books/book1.jpeg",
    },
    {
      id: 6,
      name: "Jaylon Baptista",
      image: "/images/books/book1.jpeg",
    },
  ];

  return (
    <div className="py-16">
      <div className="flex justify-between items-center text-4xl">
        <div className="text-4xl">
          <label className="font-bold">Tác giả</label>
        </div>
        <Button variant="outline" className="flex items-center gap-1">
          <label className="font-semibold text-base ">Xem thêm</label>
          <MoveRight />
        </Button>
      </div>
      <div className="w-full py-8">
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
            {profiles.map((profile, index) => (
              <CarouselItem key={index} className="sm:basis-1/2 lg:basis-1/4 xl:basis-1/6">
                <div className="flex flex-col items-center">
                  <img
                    src={profile.image}
                    alt={profile.name}
                    className="w-[176px] h-[176px] object-cover rounded-3xl shadow-md"
                  />
                  <p className="mt-4 font-semibold text-base">{profile.name}</p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className=" rounded-lg left-[calc(50%-4rem)] border-0 top-[calc(100%+28px)]" />
          <CarouselNext
            className="rounded-lg right-[calc(50%-4rem)] border-0 top-[calc(100%+28px)]" />
        </Carousel>
        <div className="mt-4 text-center text-base">
          {current} / {count}
        </div>
      </div>
    </div>
  );
}

export default Authors;

// Custom CSS for Swiper - add to your global CSS file or a component-specific CSS module

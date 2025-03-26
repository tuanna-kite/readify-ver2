"use client";
import React from "react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import { EffectCoverflow, Pagination } from "swiper/modules";
import { BookCover } from "@/components/ui/book-cover/BookCover";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem, CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card } from "@/components/ui/card";
import { cn } from '@/lib/utils';
import { ArrowRight } from "iconsax-react";

function BookCarousel({ images }: { images: string[] }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  console.log("current :", current);
  React.useEffect(() => {
    if (!api) {
      return;
    }
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const renderAnimationMotion = (index: number) => {
    if (current === 0) {
      if (index === images.length - 1) {
        return true
      } else {
        return false
      }
    } else {
      if (current - 1 === index) {
        return true
      } else {
        return false
      }
    }
  }

  return (
    <div className="w-full lg:w-3/5">
      <Carousel
        setApi={setApi}
        className="w-full z-20"
        opts={{ loop: true }}
      >
        <CarouselContent className="py-3">
          {images.map((imgUrl, index) => {
            return (
              <CarouselItem key={index} className={cn("basis-[33%] pl-4", {
              })}>
                <div className={cn("transition-transform duration-500 scale-[0.85]", {
                  "scale-[0.9]": renderAnimationMotion(index),
                  "relative": current === 0 ? index === images.length - 1 : current - 1 === index,
                })}>
                    <BookCover active={renderAnimationMotion(index)} imageUrl={imgUrl} />
                </div>
              </CarouselItem>
            )
          })}
        </CarouselContent>
        <CarouselPrevious className="bg-[#F4F4F5] rounded-lg top-[calc(100%-1rem)] translate-y-[-50px] right-20 z-20 border-none h-12" />
        <CarouselNext
          className="bg-[#F4F4F5] rounded-lg top-[calc(100%-1rem)] translate-y-[-50px] right-10 z-20 border-none h-12" />

      </Carousel>
    </div>
  );
}

export default BookCarousel;

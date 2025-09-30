"use client";
import React from "react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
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
import { IProduct } from "@/hooks/useProduct";
import { useRouter } from 'next/navigation';
import { Routes } from '@/lib/routes/routes';

function BookCarousel({ content }: { content: IProduct[] }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const router = useRouter();

  React.useEffect(() => {
    if (!api) {
      return;
    }
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const renderAnimationMotion = (index: number) => {
      if (current === index) {
        return true
      } else {
        return false
      }
  }

  const navigateToDetail = (slug: string) => {
    router.push(Routes.detailSlug(slug))
  }

  return (
    <div className="w-full md:w-1/2 xl:w-3/5">
      <Carousel
        setApi={setApi}
        className="w-full z-20"
        opts={{ loop: true, align: 'start' }}
      >
        <CarouselContent className="py-3">
          {content.map((book, index) => {
            return (
              <CarouselItem key={index} className={cn("xl:basis-[33%] lg:basis-[55%] basis-[80%] pl-4", {
              })}>
                <div
                  onClick={() => navigateToDetail(book.slug)}
                  className={cn("transition-transform duration-500 scale-[0.85]", {
                  "scale-[0.9]": renderAnimationMotion(index),
                })}>
                    <BookCover active={renderAnimationMotion(index)} imageUrl={book.thumbnail} />
                </div>
              </CarouselItem>
            )
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex bg-[#F4F4F5] rounded-lg top-[calc(100%-1rem)] translate-y-[-50px] md:right-10 right-20 z-20 border-none h-12" />
        <CarouselNext
          className="hidden md:flex bg-[#F4F4F5] rounded-lg top-[calc(100%-1rem)] translate-y-[-50px] md:right-0 right-10 z-20 border-none h-12" />

      </Carousel>
    </div>
  );
}

export default BookCarousel;

"use client";

import React, { useEffect, useRef, useState } from 'react';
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
import { isMobile, isTablet } from '@/ultils';
import Image from 'next/image';
import { useAuthors } from '@/hooks/useAuthors';
import { IRequestParams } from '@/lib/apis/interfaces';
import { useRouter } from 'next/navigation';

function Authors() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [currentPage, setCurrentPage] = useState(1);

  const router = useRouter();

  const params: IRequestParams = {
    page: currentPage,
    limit: itemsPerPage
  };

  const { data: authorsData, isLoading } = useAuthors().getAuthors(params);

  const profiles = authorsData?.items || [];


  useEffect(() => {
    const handleResize = () => {
      // Điều chỉnh số lượng item dựa trên kích thước màn hình
      if (isMobile() || isTablet()) {
        setItemsPerPage(4);
      } else {
        setItemsPerPage(6);
      }
    };

    // Khởi tạo ban đầu
    handleResize();

    // Thêm event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
      setCurrentPage(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const handleNavigateToList = () => {
    router.push('/authors')
  }

  return (
    <div className="md:py-16 py-8">
      <div className="flex justify-between items-center text-4xl">
        <div className="md:text-4xl text-2xl">
          <label className="font-bold">Tác giả</label>
        </div>
        <Button onClick={handleNavigateToList} variant="outline" className="flex items-center gap-1">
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
          {
            !isMobile() && (
              <CarouselContent className="">
                {profiles.map((profile, index) => (
                  <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/4 lg:basis-1/6">
                    <div className="flex flex-col items-center">
                      <img
                        src={profile.image}
                        alt={profile.name}
                        className="w-full  aspect-square object-cover rounded-3xl shadow-md"
                      />
                      <p className="mt-4 font-semibold text-base">{profile.name}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            )
          }
          {
            isMobile() && (
              <CarouselContent className="flex md:hidden">
                {Array.from({ length: Math.ceil(profiles.length / 4) }).map((_, rowIndex) => {
                  const currentProfiles = profiles.slice(rowIndex * 4, Math.min((rowIndex + 1) * 4, profiles.length));
                  return (
                    <CarouselItem key={rowIndex} className="basis-full">
                      <div className="grid grid-cols-2 gap-4">
                        {currentProfiles.map((profile, index) => (
                          <div key={profile.id} className="flex flex-col items-center">
                            <img
                              src={profile.image}
                              alt={profile.name}
                              className="w-full  aspect-square object-cover rounded-3xl shadow-md"
                            />
                            <p className="mt-4 font-semibold text-base">{profile.name}</p>
                          </div>                        ))}
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>

            )
          }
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

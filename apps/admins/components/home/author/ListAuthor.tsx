"use client";
import React, { useEffect, useState } from 'react';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { isMobile, isTablet } from '@/ultils';
import { useAuthors } from '@/hooks/useAuthors';
import { IRequestParams } from '@/lib/apis/interfaces';

interface IListAuthorProps {}

function ListAuthor({}: IListAuthorProps) {
  const [value, setValue] = useState("1");
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);

  const params: IRequestParams = {
    page: currentPage,
    limit: itemsPerPage
  };

  const { data: authorsData, isLoading, isFetching } = useAuthors().getAuthors(params);

  useEffect(() => {
    const handleResize = () => {
      // Điều chỉnh số lượng item dựa trên kích thước màn hình
      if (isMobile() || isTablet()) {
        setItemsPerPage(12);
      } else {
        setItemsPerPage(18);
      }
    };

    // Khởi tạo ban đầu
    handleResize();

    // Thêm event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
      setCurrentPage(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  if (isLoading && !authorsData) {
    return <div>Đang tải...</div>;
  }

  const profiles = authorsData?.items || [];

  return (
    <div className="w-full">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
        }}
        className="w-full py-10"
      >
        <CarouselContent className="flex">
          {Array.from({ length: Math.ceil(profiles.length / itemsPerPage) }).map(
            (_, rowIndex) => {
              const currentProfiles = profiles.slice(
                rowIndex * itemsPerPage,
                Math.min((rowIndex + 1) * itemsPerPage, profiles.length),
              );
              return (
                <CarouselItem key={rowIndex} className="basis-full">
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {currentProfiles.map((profile, index) => (
                      <div key={profile.id} className="flex flex-col items-center">
                        <img
                          src={profile.image || "/images/books/book1.jpeg"}
                          alt={profile.name}
                          className="w-full aspect-square object-cover rounded-3xl shadow-md"
                          loading="lazy"
                        />
                        <p className="mt-4 font-semibold text-base">
                          {profile.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </CarouselItem>
              );
            },
          )}
        </CarouselContent>

        <CarouselPrevious className="rounded-lg left-[calc(50%-4rem)] border-0 top-[calc(100%+28px)]" />
        <CarouselNext className="rounded-lg right-[calc(50%-4rem)] border-0 top-[calc(100%+28px)]" />
      </Carousel>
      <div className="mt-4 text-center text-base">
        {current} / {count}
        {isFetching && <div className="text-sm text-gray-500">Đang tải thêm...</div>}
      </div>
    </div>
  );
}

export default ListAuthor;
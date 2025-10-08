"use client";

import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useRouter } from "next/navigation";
import { Routes } from "@/lib/routes/routes";
import { isMobile } from "@/ultils";
import { Toggle } from "@/components/ui/toggle";
import { Book, Bookmark, Notepad2, SearchNormal } from "iconsax-react";
import { IProduct, IRequestProduct, useProducts } from "@/hooks/useProduct";

interface Book {
  id: number;
  cover: string;
  title: string;
  author: string;
}

const BestSellers = () => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const router = useRouter();

  const params: IRequestProduct = {
    page: 1,
    limit: 10,
  };

  const { data: bestSellerData, isLoading } =
    useProducts().getBestSeller(params);
  const books = bestSellerData?.items || [];

  const handleNavigateToProductDetail = (book: IProduct) => {
    router.push(Routes.detailSlug(book.slug));
  };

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
    <div className="mt-4 md:mt-16 lg:mt-24">
      <div className="w-full flex lg:hidden bg-white border-b-zinc-200 border-t-zinc-200 md:bg-transparent py-4 justify-between md:justify-center md:gap-14 items-center">
        <Toggle
          variant="outline"
          className="border-none shadow-none flex flex-col items-center gap-1 data-[state=on]:bg-transparent h-auto py-2"
        >
          <Notepad2 size={24} color="#71717B" />
          <span className="text-sm text-text-secondary font-light">
            Khám phá
          </span>
        </Toggle>
        <Toggle
          variant="outline"
          className="border-none shadow-none flex flex-col items-center gap-1 data-[state=on]:bg-transparent h-auto py-2"
        >
          <Book size={24} color="#71717B" />
          <span className="text-sm text-text-secondary font-light">
            Sách điện tử
          </span>
        </Toggle>
        <Toggle
          variant="outline"
          className="border-none shadow-none flex flex-col items-center gap-1 data-[state=on]:bg-transparent h-auto py-2"
        >
          <SearchNormal size={24} color="#71717B" />
          <span className="text-sm text-text-secondary font-light">
            Tìm kiếm
          </span>
        </Toggle>
        <Toggle
          variant="outline"
          className="border-none shadow-none flex flex-col items-center gap-1 data-[state=on]:bg-transparent h-auto py-2"
        >
          <Bookmark size={24} color="#71717B" />
          <span className="text-sm text-text-secondary font-light">
            Thư viện
          </span>
        </Toggle>
      </div>
      <div className="flex items-start md:flex-row flex-col">
        <div className="mr-4 mt-4 shrink-0 flex md:flex-col flex-row gap-2 mb-6 md:mb-0">
          <div className="font-bold text-primary md:text-4xl text-2xl">Top</div>
          <div className="md:text-4xl text-2xl text-primary">Search</div>
        </div>
        <div className="w-full">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            {!isMobile() && (
              <CarouselContent className="hidden md:flex">
                {books.map((item, index) => (
                  <CarouselItem
                    key={index}
                    className="sm:basis-1/2 lg:basis-2/5 xl:basis-1/3"
                  >
                    <div
                      onClick={() => handleNavigateToProductDetail(item)}
                      className="flex items-center h-full cursor-pointer"
                    >
                      <div className="h-full relative">
                        <Image
                          src={item.thumbnail}
                          height={180}
                          width={120}
                          alt={item.name}
                          className="rounded-2xl aspect-[3/4]"
                        />
                        <div
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.2) 1.8%, rgba(255, 255, 255, 0.144) 3.2%, rgba(0, 0, 0, 0.132) 5%, rgba(247, 254, 255, 0.112) 10%, rgba(255, 255, 255, 0) 50%)",
                          }}
                          className="rounded-2xl absolute w-full h-full top-0 bottom-0 left-0 right-0"
                        ></div>
                      </div>
                      <div className="px-4 max-w-1/2">
                        <div className="text-lg font-semibold line-clamp-2">
                          {item.name}
                        </div>
                        <div className="text-sm font-normal text-text-secondary">
                          {item.author.name}
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            )}
            {isMobile() && (
              <CarouselContent className="flex md:hidden">
                {Array.from({ length: Math.ceil(books.length / 2) }).map(
                  (item, rowIndex) => {
                    const currentBooks = books.slice(
                      rowIndex * 2,
                      Math.min((rowIndex + 1) * 2, books.length),
                    );
                    return (
                      <CarouselItem key={rowIndex} className="basis-[90%]">
                        <div className="flex flex-col gap-4">
                          {currentBooks.map((book, index) => (
                            <div
                              key={index}
                              onClick={() =>
                                handleNavigateToProductDetail(book)
                              }
                              className="flex items-center cursor-pointer"
                            >
                              <div className="relative">
                                <Image
                                  src={book.thumbnail}
                                  height={120}
                                  width={80}
                                  alt={book.name}
                                  className="rounded-2xl aspect-[3/4] object-cover"
                                />
                                <div
                                  style={{
                                    background:
                                      "linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.2) 1.8%, rgba(255, 255, 255, 0.144) 3.2%, rgba(0, 0, 0, 0.132) 5%, rgba(247, 254, 255, 0.112) 10%, rgba(255, 255, 255, 0) 50%)",
                                  }}
                                  className="rounded-2xl absolute w-full h-full top-0 bottom-0 left-0 right-0"
                                ></div>
                              </div>
                              <div className="px-4 flex-1">
                                <div className="text-base font-semibold line-clamp-2">
                                  {book.name}
                                </div>
                                <div className="text-sm font-normal text-text-secondary">
                                  {book.author.name}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CarouselItem>
                    );
                  },
                )}
              </CarouselContent>
            )}
            <CarouselPrevious className="bg-[#F4F4F5] border-none rounded-lg top-[calc(100%+0.5rem)] translate-y-[-50px] left-[-100px] hidden md:flex" />
            <CarouselNext className="bg-[#F4F4F5] rounded-lg border-none top-[calc(100%+0.5rem)] translate-y-[-50px] left-[-90px] translate-x-full hidden md:flex" />
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default BestSellers;

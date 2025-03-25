"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Rating } from "react-simple-star-rating";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { BagHappy, Share } from "iconsax-react";
import About from '@/components/products/detail/About';
import Feedback from '@/components/products/detail/Feedback';
import Favorite from '@/components/products/detail/Favorite';
import { Connect } from '@/components/home/Connect';
import { useRouter } from 'next/navigation';
import { Routes } from '@/lib/routes/routes';

function DetailProduct() {
  const information = [
    { label: "Tác giả", value: "Cao Mai Vân" },
    { label: "Thể loại", value: "Thơ - Tản văn" },
    { label: "Nhà xuất bản", value: "NXB Văn học" },
    { label: "Số tập", value: "24 tập" },
  ];

  const router = useRouter();

  const [valueClassify, setValueClassify] = useState<string[]>([]);
  const handleClickRead = () => {
    router.push(Routes.readBook)
  };
  const handleClickHeart = () => {};
  const handleClickShare = () => {};

  return (
    <div className="py-[156px]">
      <div className="flex gap-16">
        <div className="basis-1/3 relative">
          <Image
            className="rounded-3xl"
            width={714}
            height="1080"
            src="/images/books/book1.jpeg"
            alt="book"
          />
        </div>
        <div className="basis-2/3 flex flex-col gap-12">
          <div className="flex flex-col gap-8">
            <div>
              <div className="text-4xl font-semibold">
                The Last Thing He Told Me
              </div>
              <div className="pt-3 flex items-center">
                <div className="text-base text-text-secondary mr-1">4.8</div>
                <Rating
                  className="flex items-center"
                  style={{ display: "flex", alignItems: "center" }}
                  readonly
                  size={16}
                  initialValue={3.5}
                  allowFraction
                  emptyStyle={{ display: "flex" }}
                  fillStyle={{ display: "-webkit-inline-box" }}
                />
                <div className="pl-4 text-base text-text-secondary">
                  (6 Nhận xét)
                </div>
              </div>
            </div>
            <div className="pb-4 border-b border-zinc-200 flex">
              {information.map((item) => (
                <div className="basis-1/4">
                  <div className="text-base text-text-secondary">
                    {item.label}
                  </div>
                  <div className="text-base">{item.value}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-6 items-center">
              <div className="text-lg text-text-secondary line-through">
                199.000đ
              </div>
              <div className="text-primary text-4xl font-semibold">99.000đ</div>
            </div>
            <div className="flex gap-8 items-start">
              <div className="text-base text-text-secondary pt-1.5">
                Phân loại
              </div>
              <ToggleGroup
                type="multiple"
                className="grid grid-cols-3 gap-2"
                value={valueClassify}
                onValueChange={(val) => setValueClassify(val)}
              >
                <ToggleGroupItem
                  variant="custom-outline"
                  value="bold1"
                  aria-label="Toggle bold"
                >
                  <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
                    <div className="text-sm font-light">Tập 1</div>
                    <div className="text-sm font-light">99.000đ</div>
                  </div>
                </ToggleGroupItem>
                <ToggleGroupItem
                  variant="custom-outline"
                  value="bold2"
                  aria-label="Toggle bold"
                >
                  <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
                    <div className="text-sm font-light">Tập 2</div>
                    <div className="text-sm font-light">99.000đ</div>
                  </div>
                </ToggleGroupItem>
                <ToggleGroupItem
                  variant="custom-outline"
                  value="bold3"
                  aria-label="Toggle bold"
                >
                  <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
                    <div className="text-sm font-light">Tập 3</div>
                    <div className="text-sm font-light">99.000đ</div>
                  </div>
                </ToggleGroupItem>
                <ToggleGroupItem
                  variant="custom-outline"
                  value="bold4"
                  aria-label="Toggle bold"
                >
                  <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
                    <div className="text-sm font-light">Tập 4</div>
                    <div className="text-sm font-light">99.000đ</div>
                  </div>
                </ToggleGroupItem>
                <ToggleGroupItem
                  variant="custom-outline"
                  value="bold5"
                  aria-label="Toggle bold"
                >
                  <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
                    <div className="text-sm font-light">Đặc Biệt</div>
                    <div className="text-sm font-light">99.000đ</div>
                  </div>
                </ToggleGroupItem>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9 rounded-lg px-3.5 border-zinc-300 hover:border-zinc-300 gap-2 flex justify-center w-[200px]"
                >
                  <div className="text-sm text-text-secondary font-semibold">
                    Xem thêm
                  </div>
                  <svg
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.5253 15.6833C12.3669 15.6833 12.2086 15.625 12.0836 15.5C11.8419 15.2583 11.8419 14.8583 12.0836 14.6167L16.7003 10L12.0836 5.38334C11.8419 5.14167 11.8419 4.74167 12.0836 4.50001C12.3253 4.25834 12.7253 4.25834 12.9669 4.50001L18.0253 9.55834C18.2669 9.80001 18.2669 10.2 18.0253 10.4417L12.9669 15.5C12.8419 15.625 12.6836 15.6833 12.5253 15.6833Z"
                      fill="#71717B"
                    />
                    <path
                      d="M17.442 10.625H3.41699C3.07533 10.625 2.79199 10.3417 2.79199 10C2.79199 9.65833 3.07533 9.375 3.41699 9.375H17.442C17.7837 9.375 18.067 9.65833 18.067 10C18.067 10.3417 17.7837 10.625 17.442 10.625Z"
                      fill="#71717B"
                    />
                  </svg>
                </Button>
              </ToggleGroup>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <Button
                  onClick={handleClickRead}
                  variant="outline"
                  className="flex items-center justify-center gap-2 rounded-lg border-primary-light hover:border-primary-light flex-1"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 22.08C11.7 22.08 11.4 22.01 11.15 21.87C9.28 20.85 5.99 19.77 3.93 19.5L3.64 19.46C2.33 19.3 1.25 18.07 1.25 16.74V4.66001C1.25 3.87001 1.56 3.15001 2.13 2.63001C2.7 2.11001 3.44 1.86001 4.22 1.93001C6.42 2.10001 9.74 3.20001 11.62 4.38001L11.86 4.52001C11.93 4.56001 12.08 4.56001 12.14 4.53001L12.3 4.43001C14.18 3.25001 17.5 2.13001 19.71 1.94001C19.73 1.94001 19.81 1.94001 19.83 1.94001C20.56 1.87001 21.31 2.13001 21.87 2.65001C22.44 3.17001 22.75 3.89001 22.75 4.68001V16.75C22.75 18.09 21.67 19.31 20.35 19.47L20.02 19.51C17.96 19.78 14.66 20.87 12.83 21.88C12.59 22.02 12.3 22.08 12 22.08ZM3.98 3.42001C3.66 3.42001 3.37 3.53001 3.14 3.74001C2.89 3.97001 2.75 4.30001 2.75 4.66001V16.74C2.75 17.33 3.26 17.9 3.83 17.98L4.13 18.02C6.38 18.32 9.83 19.45 11.83 20.54C11.92 20.58 12.05 20.59 12.1 20.57C14.1 19.46 17.57 18.32 19.83 18.02L20.17 17.98C20.74 17.91 21.25 17.33 21.25 16.74V4.67001C21.25 4.30001 21.11 3.98001 20.86 3.74001C20.6 3.51001 20.27 3.40001 19.9 3.42001C19.88 3.42001 19.8 3.42001 19.78 3.42001C17.87 3.59001 14.79 4.62001 13.11 5.67001L12.95 5.78001C12.4 6.12001 11.62 6.12001 11.09 5.79001L10.85 5.65001C9.14 4.60001 6.06 3.58001 4.1 3.42001C4.06 3.42001 4.02 3.42001 3.98 3.42001Z"
                      fill="#D2A96E"
                    />
                    <path
                      d="M12 21.24C11.59 21.24 11.25 20.9 11.25 20.49V5.48999C11.25 5.07999 11.59 4.73999 12 4.73999C12.41 4.73999 12.75 5.07999 12.75 5.48999V20.49C12.75 20.91 12.41 21.24 12 21.24Z"
                      fill="#D2A96E"
                    />
                    <path
                      d="M7.75 9.23999H5.5C5.09 9.23999 4.75 8.89999 4.75 8.48999C4.75 8.07999 5.09 7.73999 5.5 7.73999H7.75C8.16 7.73999 8.5 8.07999 8.5 8.48999C8.5 8.89999 8.16 9.23999 7.75 9.23999Z"
                      fill="white"
                    />
                    <path
                      d="M8.5 12.24H5.5C5.09 12.24 4.75 11.9 4.75 11.49C4.75 11.08 5.09 10.74 5.5 10.74H8.5C8.91 10.74 9.25 11.08 9.25 11.49C9.25 11.9 8.91 12.24 8.5 12.24Z"
                      fill="white"
                    />
                  </svg>
                  <div className="font-semibold text-primary text-base">
                    Đọc sách
                  </div>
                </Button>
                <Button
                  onClick={handleClickHeart}
                  className="px-2 bg-zinc-100 rounded-lg hover:bg-primary"
                >
                  <Heart size="32" color="#71717B" />
                </Button>
                <Button
                  onClick={handleClickShare}
                  className="px-2 bg-zinc-100 rounded-lg hover:bg-primary"
                >
                  <Share size="32" color="#71717B"/>
                </Button>
              </div>
              <div className="flex gap-4">
                <Button
                  onClick={handleClickRead}
                  variant="outline"
                  className="flex items-center justify-center gap-2 rounded-lg border-primary-light hover:border-primary-light flex-1"
                >
                  <BagHappy size="24" color="#D2A96E" />
                  <div className="font-semibold text-primary text-base">
                    Thêm vào giỏ hàng
                  </div>
                </Button>
                <Button
                  onClick={handleClickRead}
                  variant="outline"
                  className="text-base font-semibold text-white hover:bg-primary-700 flex items-center justify-center gap-2 rounded-lg bg-primary hover:border-primary-light flex-1"
                >
                  Mua ngay
                </Button>
              </div>
            </div>
          </div>
          <About />
          <Feedback />
        </div>
      </div>

      <Favorite />
      <Connect />

    </div>
  );
}

export default DetailProduct;

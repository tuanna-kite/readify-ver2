"use client";

import { useRouter } from 'next/navigation';
import { Progress } from '@/components/ui/progress';
import { Button } from "../ui/button";
import { Routes } from '@/lib/routes/routes';

interface PropsBook {
  title: string;
  author: string;
  coverImage: string;
  originalPrice: string;
  salePrice: string;
  label: string;
}

const BookSale = (data: PropsBook) => {
  const router = useRouter();
const navigateToProductDetail = () => {
  router.push(`${Routes.product}/1`)
}
  return (
    <div className="flex flex-col" onClick={navigateToProductDetail}>
      {/* Book Cover Image with HOT label */}
      <div className="relative mb-2">
        <div className="rounded-3xl overflow-hidden shadow-md">
          <img
            src={data.coverImage}
            alt={data.title}
            className="w-full aspect-[3/4] object-cover"
          />
        </div>

        {/* HOT label */}
        <div className="rounded-l-lg rounded-bl-lg absolute top-6 right-0 bg-orange-600 text-white px-[10px] py-1 text-sm font-semibold">
          {data.label}
        </div>
      </div>

      {/* Book info */}
      <div className="text-lg font-medium truncate mt-5">{data.title}</div>
      <div className="text-gray-500 text-sm">{data.author}</div>
      <div className="flex items-end justify-between mt-1 gap-5">
        <div className="flex flex-col gap-0.5 flex-1 relative">
          <div className="line-through text-sm">{data.originalPrice}</div>
          <div className="font-semibold text-xl">{data.salePrice}</div>
          <Progress className="h-5 " value={20}>
          </Progress>
          <div className="absolute bottom-0.5 text-white text-xs font-semibold left-[28px]">Đang bán chaỵ</div>
        </div>
        <Button onClick={navigateToProductDetail} size="lg" className="font-semibold">Mua ngay</Button>
      </div>
    </div>
  );
};

export default BookSale
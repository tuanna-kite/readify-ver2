"use client";

import { useRouter } from 'next/navigation';
import { Progress } from '@/components/ui/progress';
import { Button } from "../ui/button";
import { Routes } from '@/lib/routes/routes';
import { IProduct } from '@/hooks/useProduct';
import { formatCurrency } from '@/ultils';

interface PropsBook {
  data: IProduct
}

const BookSale = ({ data }: PropsBook) => {
  const router = useRouter();
  const navigateToProductDetail = () => {
    router.push(Routes.detailSlug(data.slug));
  };
  const handleClickBuy = () => {
    router.push(`${Routes.checkout}?slug=${data?.slug}`)
  }
  return (
    <div
      className="flex lg:flex-col flex-row lg:items-stretch items-center gap-3 lg:gap-0"
      onClick={navigateToProductDetail}
    >
      {/* Book Cover Image with HOT label */}
      <div className="relative shrink-0">
        <div className="rounded-xl overflow-hidden shadow-md">
          <img
            src={data.thumbnail}
            alt={data.name}
            className="lg:w-full w-[100px] aspect-[3/4] object-cover"
          />
          <div
            style={{
              background:
                "linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.2) 1.8%, rgba(255, 255, 255, 0.144) 3.2%, rgba(0, 0, 0, 0.132) 5%, rgba(247, 254, 255, 0.112) 10%, rgba(255, 255, 255, 0) 50%)",
            }}
            className="rounded-3xl absolute w-full h-full top-0 bottom-0 left-0 right-0"
          ></div>
        </div>

        {/* HOT label */}
        <div className="rounded-l-lg rounded-bl-lg absolute top-6 right-0 bg-orange-600 text-white px-[10px] py-1 text-sm font-semibold">
          {data.label}
        </div>
      </div>

      {/*<div className="flex lg:hidden flex-col gap-1 flex-1">*/}
      {/*  <div className="text-lg font-medium truncate">{data.title}</div>*/}
      {/*  <div className="text-gray-500 text-sm">{data.author}</div>*/}
      {/*  <div className="flex items-end justify-between mt-1 gap-5">*/}
      {/*    <div className="flex flex-col gap-0.5 flex-1 relative">*/}
      {/*      <div className="line-through text-sm">{data.originalPrice}</div>*/}
      {/*      <div className="font-semibold text-xl">{data.salePrice}</div>*/}
      {/*      <Progress className="h-5 " value={20}>*/}
      {/*      </Progress>*/}
      {/*      <div className="absolute bottom-0.5 text-white text-xs font-semibold ">Đang bán chaỵ</div>*/}
      {/*    </div>*/}
      {/*    <Button onClick={navigateToProductDetail} size="lg" className="font-semibold">Mua ngay</Button>*/}
      {/*  </div>*/}

      {/*</div>*/}

      {/* Book info */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <div className="text-lg font-medium truncate lg:mt-5">{data.name}</div>
        <div className="text-gray-500 text-sm min-w-0">{data.author.name}</div>
        <div className="flex items-end justify-between mt-1 gap-5">
          <div className="flex flex-col gap-0.5 flex-1 relative">
            <div className="line-through text-sm">{formatCurrency(data.originalPrice)}</div>
            <div className="font-semibold text-xl">{formatCurrency(data.price)}</div>
            <Progress className="h-5 " value={20}></Progress>
            <div className="absolute bottom-0.5 text-white text-[10px] md:text-xs font-semibold text-center left-0 w-full">
              Đang bán chaỵ
            </div>
          </div>
          <Button
            onClick={handleClickBuy}
            size="lg"
            className="font-semibold px-2 lg:px-6"
          >
            Mua ngay
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookSale
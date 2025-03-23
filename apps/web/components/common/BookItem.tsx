"use client";

import { useRouter } from 'next/navigation';

interface PropsBook {
  title: string;
  author: string;
  coverImage: string;
  originalPrice: string;
  salePrice: string;
  label: string;
}

const BookCard = (data: PropsBook) => {
  const router = useRouter();

  return (
    <div className="flex flex-col" onClick={() => router.push('/products/1')}>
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

      {/* Price info */}
      <div className="flex items-center">
        <span className="text-amber-500 font-bold text-xl">{data.salePrice}</span>
        <span className="text-gray-400 line-through text-sm ml-2">{data.originalPrice}</span>
      </div>
    </div>
  );
};

export default BookCard
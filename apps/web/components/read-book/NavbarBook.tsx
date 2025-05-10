import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { IProduct } from '@/hooks/useProduct';
import { formatCurrency } from '@/ultils';

const NavbarBook = ({content}: {content?: IProduct}) => {
  return (
    <div className="hidden w-[300px] p-6 bg-zinc-100 h-full lg:flex flex-col">
      <div className="flex items-center gap-3">
        <Image
         className="rounded-lg"
          src={content?.thumbnail || "/images/books/book2.jpeg"} alt="book" width={80} height={120} />
        <div className="">
          <div className="text-lg font-semibold leading-7">{content?.name}</div>
          <div className="text-sm text-text-secondary">{content?.author?.name}</div>
        </div>
      </div>
      <div className="my-8 h-[1px] w-full bg-zinc-200"></div>
      <Button className="w-full">{formatCurrency(content?.price)}đ</Button>
      <div 
        className="mt-8 text-base text-justify overflow-hidden flex-1 pb-20"
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 'unset',
          WebkitBoxOrient: 'vertical',
          textOverflow: 'ellipsis',
          overflow: 'hidden'
        }}
      >
        {content?.description}
      </div>
    </div>
  )
}

export default NavbarBook
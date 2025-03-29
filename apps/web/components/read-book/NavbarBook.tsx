import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const NavbarBook = () => {
  return (
    <div className="hidden lg:block w-[300px] p-6 bg-zinc-100 h-full">
      <div className="flex items-center gap-3">
        <Image
         className="rounded-lg"
          src="/images/books/book2.jpeg" alt="book" width={80} height={120} />
        <div className="">
          <div className="text-lg font-semibold leading-7">Mười năm tuổi hai mươi</div>
          <div className="text-sm text-text-secondary">Author</div>
        </div>
      </div>
      <div className="my-8 h-[1px] w-full bg-zinc-200"></div>
      <Button className="w-full">99.000đ</Button>
      <div className="my-8 text-base text-justify">
        Cuốn sách tập hợp những câu chuyện cuộc đời của tác giả trong nhiều vấn đề như học tập, công việc, gia đình, hôn nhân. Sự chiêm nghiệm và lạc quan xuyên suốt cuốn sách dẫn dắt bạn đọc đi vào cuộc đời của tác giả, từ đó rút ra những bài học quý báu cho bản thân mình.
        Readify trân trọng giới thiệu Mười năm tuổi hai mươi - tác giả Cao Mai Vân.
      </div>
    </div>
  )
}

export default NavbarBook
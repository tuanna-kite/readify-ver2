"use client";

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Progress } from '@/components/ui/progress';

const ContentBook = () => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const progress = (current * 100) / count;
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
    <div className="lg:mx-auto lg:w-[calc(100vw-300px)] w-full flex flex-col justify-between">
      <Carousel setApi={setApi} className="w-full lg:py-12 py-6">
        <CarouselContent className="">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="w-[calc(100vw-300px)]">
              <div className='lg:w-[460px] mx-auto px-4 md:px-6'>
                Thế nhưng đừng quên những năm 20 tràn trề nhựa xuân ấy, trong khi đám bạn đang đi chơi và bận rộn với việc yêu đương, tập trung cho sự nghiệp và phát triển bản thân thì cô đang ở nhà ôm con. Cô phải nghỉ mất một năm ở nhà. Cô đã tự ti biết bao khi so sánh mình với các bạn. Và rồi cô luôn có cảm giác mình chưa tận hưởng cuộc sống, khi cô đã phải hy sinh sự tự do và vô tư của mình để làm vợ, làm mẹ. Tình trạng ấy có thể kéo dài đến năm 40 tuổi, cô vẫn có những áp lực kinh tế và phải chu toàn cho gia đình. Cô không dám mạo hiểm nghỉ làm, kết thúc một công việc chán ngắt, vì có thể ảnh hưởng đến gia đình...”

                Ngay khi tôi đang nhìn sang lựa chọn B thì thiên thần nói tiếp:

                “À phải rồi quyết định này hay đấy. Cô sẽ có những năm tháng được đặt chân đến nhiều nơi, học và làm việc ở môi trường quốc tế. Cô sẽ có bạn bè ở khắp nơi, mặc dù chưa nhiều tiền, vì cô ‘nướng hết vào các chuyến đi rồi còn đâu! Thế nhưng, cô không nuối tiếc số tiền mình bỏ ra để đi phượt một tháng ở châu Âu hay thử nghiệm khách sạn xịn nhất ở Tân Cương đâu. Bạn bè sẽ ghen tị với những gì cô có, đặc biệt là cái hội đang ôm con ở nhà và chật vật kiếm từng đồng ấy.

                Tất nhiên, sự tự do có cái giá của nó. Cô sẽ không yêu ai cả, chí ít cho đến gần 30 tuổi. Đừng nhìn tôi kiểu
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden lg:flex top-[50%] translate-y-0 left-[50px] rounded-lg cursor-pointer border-0 bg-zinc-200" />
        <CarouselNext className="top-[50%] hidden lg:flex translate-y-0 right-[50px] rounded-lg cursor-pointer border-0 bg-zinc-200" />
      </Carousel>
      <div className="bg-zinc-100 py-4 px-4 md:px-6 lg:px-40">
        <div className="flex justify-between items-center text-sm font-semibold text-text-secondary">
          <div>Lời mở đầu</div>
          <div>{progress}%</div>
        </div>
        <Progress value={progress} className="mt-3" />
      </div>
    </div>
  )
}

export default ContentBook
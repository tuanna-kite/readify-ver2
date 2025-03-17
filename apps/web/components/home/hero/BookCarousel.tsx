"use client";
import React from "react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import { BookCover } from "@/components/ui/book-cover/BookCover";

function BookCarousel({ images }: { images: string[] }) {
  return (
    <div className="w-full lg:w-3/5">
      <div>
        <Swiper
          effect="coverflow"
          centeredSlides={true}
          grabCursor
          initialSlide={1}
          slidesPerView="auto"
          modules={[EffectCoverflow, Pagination]}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2,
            slideShadows: false,
          }}
          keyboard={{
            enabled: true,
          }}
          mousewheel={{
            thresholdDelta: 70,
          }}
          spaceBetween={10}
          loop
        >
          {images.map((imgUrl, idx) => (
            <SwiperSlide
              key={imgUrl + idx}
              className="max-w-[284px]"
              style={{
                width: "40%",
              }}
            >
              <BookCover imageUrl={imgUrl} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default BookCarousel;

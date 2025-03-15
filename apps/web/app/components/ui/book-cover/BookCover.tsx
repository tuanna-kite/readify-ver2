"use client";
import React from "react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";

function BookCover({ images }: { images: string[] }) {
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
              style={{
                width: "50%",
                maxWidth: "284px",
                aspectRatio: "2/3",
                borderRadius: "10px",
              }}
            >
              <div
                className="block w-full h-full rounded-lg"
                style={{
                  background: `linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.20) 1.8%, rgba(255, 255, 255, 0.14) 3.2%, rgba(0, 0, 0, 0.13) 5%, rgba(247, 254, 255, 0.11) 10%, rgba(255, 255, 255, 0.00) 50%), 
              url("${imgUrl}") lightgray 50% / cover no-repeat`,
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default BookCover;

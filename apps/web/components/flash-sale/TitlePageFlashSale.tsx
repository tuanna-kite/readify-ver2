"use client"

import React, { useEffect, useState } from "react";

const TitlePageFlashSale = () => {
  const [timeLeft, setTimeLeft] = useState(3300);

  useEffect(() => {
    if (timeLeft <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // 🔹 Lấy số giờ, phút, giây từ timeLeft
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;
  
  return (
    <div className="pt-40 flex flex-col items-center justify-center h-full opacity-100">
      <div className="flex items-center">
        <div className="text-5xl font-semibold text-red-600">FLASH</div>
        <svg width="45" height="44" viewBox="0 0 45 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.4993 6.72833V37.2717L21.0326 38.94C18.9976 41.25 17.3293 40.6267 17.3293 37.5467V24.3467H11.6643C9.09762 24.3467 8.38262 22.77 10.0876 20.845L22.4993 6.72833Z" fill="#E7000B"/>
          <path opacity="0.4" d="M34.9117 23.155L22.5 37.2717V6.72834L23.9667 5.06001C26.0017 2.75001 27.67 3.37334 27.67 6.45334V19.6533H33.335C35.9017 19.6533 36.6167 21.23 34.9117 23.155Z" fill="#E7000B"/>
        </svg>
        <div className="text-5xl font-light text-red-600">SALE</div>
      </div>
      <div className="font-base">KẾT THÚC TRONG</div>
      <div className="flex items-center gap-2">
        <div className="h-10 w-10 flex items-center justify-center bg-zinc-900 rounded-lg p-1.5 text-xl text-white font-semibold">
          {String(hours).padStart(2, "0")}
        </div>
        <div className="h-10 w-10 flex items-center justify-center bg-zinc-900 rounded-lg p-1.5 text-xl text-white font-semibold">
          {String(minutes).padStart(2, "0")}
        </div>
        <div className="h-10 w-10 flex items-center justify-center bg-zinc-900 rounded-lg p-1.5 text-xl text-white font-semibold">
          {String(seconds).padStart(2, "0")}
        </div>
      </div>
    </div>
  )
}

export default TitlePageFlashSale
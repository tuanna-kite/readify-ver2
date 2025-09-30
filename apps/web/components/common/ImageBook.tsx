import React from 'react';

export default function ImageBook({url, className}: {url: string; className?: string}) {

  return (
    <div className="relative">
      <div className="rounded-lg overflow-hidden shadow-md">
        <img
          src={url}
          alt={url}
          className={`w-[60px] h-[90px] aspect-[3/4] object-cover ${className}`}
        />
      </div>
      <div style={{
        background: 'linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.2) 1.8%, rgba(255, 255, 255, 0.144) 3.2%, rgba(0, 0, 0, 0.132) 5%, rgba(247, 254, 255, 0.112) 10%, rgba(255, 255, 255, 0) 50%)'
      }} className="rounded-lg absolute w-full h-full top-0 bottom-0 left-0 right-0"></div>
    </div>
  )

}
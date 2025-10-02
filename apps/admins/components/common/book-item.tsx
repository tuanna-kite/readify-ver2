import Image from "next/image";
import React from "react";

interface BookItemProps {
  product: any;
}

const BookItem = ({ product }: BookItemProps) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-7 h-11 bg-gray-200 rounded-lg flex items-center justify-center">
        <Image
          src={product.image}
          alt={product.title}
          width={28}
          height={42}
          className="rounded-lg object-cover"
          onError={(e) => {
            // Fallback nếu ảnh không load được
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
      <div>
        <div className="font-medium text-gray-900">{product.title}</div>
        <div className="text-sm text-gray-500">{product.author}</div>
      </div>
    </div>
  );
};

export default BookItem

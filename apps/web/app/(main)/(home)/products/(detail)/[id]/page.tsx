"use client";

import React, { useState } from "react";
import Image from "next/image";
import About from "@/components/home/products/detail/About";
import Feedback from "@/components/home/products/detail/Feedback";
import Favorite from "@/components/home/products/detail/Favorite";
import { Connect } from "@/components/home/Connect";
import Details from "@/components/home/products/detail/Details";

function DetailProduct() {
  return (
    <div className="py-[156px]">
      <div className="flex gap-16">
        <div className="basis-1/3">
          <div className="sticky top-[156px]">
            <Image
              className="rounded-3xl"
              width={714}
              height="1080"
              src="/images/books/book1.jpeg"
              alt="book"
            />
          </div>
        </div>
        <div className="basis-2/3 flex flex-col gap-12">
          <Details />
          <About />
          <Feedback />
        </div>
      </div>

      <Favorite />
      <Connect />
    </div>
  );
}

export default DetailProduct;

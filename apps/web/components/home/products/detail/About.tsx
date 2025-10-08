import React from "react";
import { IProduct } from "@/hooks/useProduct";

interface IAboutProps {
  content?: IProduct;
}

const About = ({ content }: IAboutProps) => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="text-2xl font-semibold">Giới thiệu chung</div>
        <div
          className="text-base text-text-secondary leading-6"
          dangerouslySetInnerHTML={{
            __html: content?.description || "Đang cập nhật",
          }}
        ></div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="text-2xl font-semibold">Về tác giả</div>
        <div className="text-base text-text-secondary leading-6">
          {content?.author.introduction || "Đang cập nhật"}
        </div>
      </div>
    </div>
  );
};

export default About;

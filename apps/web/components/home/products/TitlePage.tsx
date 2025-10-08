import React from "react";

interface ITittlePageProps {
  title: string;
  description: string;
}

function TitlePage({ title, description }: ITittlePageProps) {
  return (
    <div className="h-[310px] lg:h-[412px] w-full bg-[url(/images/bg-product.png)] bg-center">
      <div className="flex flex-col items-center justify-center h-full opacity-100">
        <h1 className="text-3xl lg:text-5xl font-semibold text-center">
          {title}
        </h1>
        <div className="text-base pt-4 md:text-xl text-text-secondary text-center px-4 max-w-[1024px]">
          {description}
        </div>
      </div>
    </div>
  );
}

export default TitlePage;

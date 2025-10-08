import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { IProduct, useProducts } from "@/hooks/useProduct";
import { formatCurrency } from "@/ultils";
import { useRouter } from "next/navigation";
import { Routes } from "@/lib/routes/routes";

const NavbarBook = ({ content }: { content?: IProduct }) => {
  const router = useRouter();
  const { data: checkBuy } = useProducts().getCheckBuy(content?.id, {
    enabled: !!content,
  });

  const handleNavigateToDetail = () => {
    router.push(Routes.detailSlug(content?.slug as any));
  };

  return (
    <div className="hidden w-[300px] p-6 bg-zinc-100 h-full lg:flex flex-col">
      <div className="flex items-center gap-3">
        <Image
          className="rounded-lg"
          src={content?.thumbnail || "/images/books/book2.jpeg"}
          alt="book"
          width={80}
          height={120}
        />
        <div className="">
          <div className="text-lg font-semibold leading-7">{content?.name}</div>
          <div className="text-sm text-text-secondary">
            {content?.author?.name}
          </div>
        </div>
      </div>
      {!checkBuy && false && (
        <div>
          <div className="my-8 h-[1px] w-full bg-zinc-200"></div>
          <Button onClick={handleNavigateToDetail} className="w-full">
            {formatCurrency(content?.price)}đ
          </Button>
        </div>
      )}
      <div
        className="mt-8 text-base text-justify flex-1 overflow-hidden overflow-ellipsis"
        style={{
          display: "-webkit-box",
          WebkitLineClamp: 20,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          textOverflow: "ellipsis",
          maxHeight: "480px", // Ước tính cho 10 dòng (khoảng 24px mỗi dòng)
        }}
        dangerouslySetInnerHTML={{ __html: content?.description ?? "" }}
      >
        {/*{content?.description}*/}
      </div>
    </div>
  );
};

export default NavbarBook;

"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft2, CloseCircle, TableDocument } from "iconsax-react";
import NavbarBook from "@/components/read-book/NavbarBook";
import ContentBook from "@/components/read-book/ContentBook";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import type { NavItem } from "epubjs";
import { useProducts } from "@/hooks/useProduct";
import WakaUpgradeModal from "@/components/common/WakaUpgradeModal";
import { Routes } from "@/lib/routes/routes";

const ReadBook = () => {
  const router = useRouter();
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [location, setLocation] = useState<string | number>(0);
  const toc = useRef<NavItem[]>([]);
  const [openWakaModal, setOpenWakaModal] = useState(false);
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");

  if (!slug) return redirect("/not-found");

  const { data: detailBook } = useProducts().getProductBySlug(slug);

  const { data: book } = useProducts().readProduct(detailBook?.id, {
    enabled: !!detailBook,
  });

  const handleNavigateToDetail = () => {
    router.push(Routes.detailSlug(detailBook?.slug as any));
  };

  const handleOpenDrawer = () => {
    setOpenDrawer(true);
  };

  const handleOpenHref = (item: any, index: number) => {
    setLocation(item.href);
    setOpenDrawer(false);
    // if (indexOpen.includes(index)) {
    //   setLocation(item.href);
    //   setOpenDrawer(false);
    // } else {
    //   setOpenDrawer(false);
    //   setOpenWakaModal(true);
    // }
  };

  // console.log("----", readBook);

  return (
    <div>
      <div className="flex items-center justify-between bg-zinc-100 px-6 py-4">
        <div className="p-2 cursor-pointer" onClick={() => router.back()}>
          <ArrowLeft2 color="#27272A" size={24} />
        </div>
        <div className="text-lg font-semibold">{detailBook?.name}</div>
        <div className="flex items-center gap-1">
          <div onClick={handleOpenDrawer} className="p-2 cursor-pointer">
            <TableDocument size={24} color="#27272A" />
          </div>
          {/*<div className="p-2 cursor-pointer">*/}
          {/*  <Archive size={24} color="#27272A" />*/}
          {/*</div>*/}
          {/*<div className="p-2 cursor-pointer">*/}
          {/*  <Maximize2 size={24} color="#27272A" />*/}
          {/*</div>*/}
        </div>
      </div>
      <div className="flex h-[calc(100vh-72px)]">
        <NavbarBook content={detailBook} />

        <ContentBook
          // readBook={readBook}
          detailBook={detailBook}
          setOpenWakaModal={setOpenWakaModal}
          book={book?.file}
          location={location}
          setLocation={setLocation}
          toc={toc}
        />
      </div>
      <Sheet open={openDrawer} onOpenChange={(val) => setOpenDrawer(val)}>
        <SheetContent className="bg-zinc-100 p-6 [&>button]:hidden h-[calc(100vh-72px)] top-[72px]">
          <SheetHeader className="h-full">
            <SheetTitle className="flex items-center justify-between py-1.5">
              <div>Danh sách</div>
              <CloseCircle
                className="cursor-pointer"
                onClick={() => setOpenDrawer(false)}
                color="#71717B"
                size={24}
              />
            </SheetTitle>
            <Tabs
              defaultValue="account"
              className="w-full h-full overflow-hidden"
            >
              <TabsList>
                <TabsTrigger value="account">Mục lục</TabsTrigger>
              </TabsList>
              <TabsContent value="account" className="h-full">
                <div className="pt-4 flex flex-col gap-1 h-full overflow-scroll">
                  {toc?.current?.map((item, index) => (
                    <div
                      key={item.id}
                      className="p-2 cursor-pointer flex flex-row-reverse justify-end items-center gap-2"
                    >
                      <div
                        className="text-base font-light"
                        onClick={() => {
                          handleOpenHref(item, index);
                        }}
                      >
                        {item?.label}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <WakaUpgradeModal
        open={openWakaModal}
        handleNavigateToDetail={handleNavigateToDetail}
        onClose={() => setOpenWakaModal(false)}
        thumbnail={detailBook?.thumbnail || "/images/books/book2.jpeg"}
      />
    </div>
  );
};

export default ReadBook;

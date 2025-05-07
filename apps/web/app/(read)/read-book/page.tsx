"use client"

import React, { useRef, useState } from 'react';
import { Archive, ArrowLeft2, CloseCircle, Lock, Lock1, Maximize2, TableDocument } from 'iconsax-react';
import NavbarBook from '@/components/read-book/NavbarBook';
import ContentBook from '@/components/read-book/ContentBook';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetOverlay,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import type { NavItem } from 'epubjs';
import { useProducts } from '@/hooks/useProduct';
import WakaUpgradeModal from '@/components/common/WakaUpgradeModal';

const ReadBook = () => {
  const router = useRouter();
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [location, setLocation] = useState<string | number>(0);
  const toc = useRef<NavItem[]>([])
  const [openWakaModal, setOpenWakaModal] = useState(false);

  const searchParams = useSearchParams()
  const slug = searchParams.get('slug') || '';
  const indexOpen = [0,1,2];


  const {data: detailBook} = useProducts().getProductBySlug(slug);
  const {data: book} = useProducts().readProduct(detailBook?.id, {
    enabled: !!detailBook
  })

  const handleOpenDrawer = () => {
    setOpenDrawer(true);
  }

  const handleOpenHref = (item: any, index: number) => {
    if (indexOpen.includes(index)) {
      setLocation(item.href);
      setOpenDrawer(false);
    } else {
      setOpenDrawer(false);
      setOpenWakaModal(true);
    }
  }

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
                <div className="p-2 cursor-pointer">
                  <Archive size={24} color="#27272A" />
                </div>
                <div className="p-2 cursor-pointer">
                  <Maximize2 size={24} color="#27272A" />
                </div>
              </div>
            </div>
            <div className="flex h-[calc(100vh-72px)]">
              <NavbarBook content={detailBook}/>
              <ContentBook
                book={book?.file}
                location={location}
                setLocation={setLocation}
                toc={toc}
              />
            </div>
          <Sheet
            open={openDrawer}
            onOpenChange={(val) => setOpenDrawer(val)}>
            <SheetContent className="bg-zinc-100 p-6 [&>button]:hidden h-[calc(100vh-72px)] top-[72px]">
              <SheetHeader className="h-full">
                <SheetTitle className="flex items-center justify-between py-1.5">
                  <div>Danh sách</div>
                  <CloseCircle className="cursor-pointer" onClick={() => setOpenDrawer(false)} color="#71717B" size={24}/>
                </SheetTitle>
                <Tabs defaultValue="account" className="w-full h-full overflow-hidden">
                  <TabsList>
                    <TabsTrigger value="account">Mục lục</TabsTrigger>
                    <TabsTrigger value="password">Dấu trang</TabsTrigger>
                  </TabsList>
                  <TabsContent value="account" className="h-full">
                    <div className="pt-4 flex flex-col gap-1 h-full overflow-scroll">
                      {toc?.current?.map((item, index) => (
                        <div className="p-2 cursor-pointer">
                          <div className="text-base font-light" onClick={() => {
                            handleOpenHref(item, index)
                          }}>{item?.label}</div>
                          {
                            !indexOpen.includes(index) && (
                              <Lock1 color="#E7000B" size={20}/>
                            )
                          }
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="password">Change your password here.</TabsContent>
                </Tabs>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <WakaUpgradeModal open={openWakaModal} onClose={() => setOpenWakaModal(false)} thumbnail={detailBook?.thumbnail || "/images/books/book2.jpeg"} />
        </div>
    )
}

export default ReadBook
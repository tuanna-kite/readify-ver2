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
import { useRouter } from 'next/navigation';
import type { NavItem } from 'epubjs';

const ReadBook = () => {
  const router = useRouter();
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [location, setLocation] = useState<string | number>(0);
  const toc = useRef<NavItem[]>([])



  const handleOpenDrawer = () => {
    setOpenDrawer(true);
  }

    return (
        <div>
            <div className="flex items-center justify-between bg-zinc-100 px-6 py-4">
              <div className="p-2 cursor-pointer" onClick={() => router.back()}>
                <ArrowLeft2 color="#27272A" size={24} />
              </div>
              <div className="text-lg font-semibold">Mười năm tuổi hai mươi</div>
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
              <NavbarBook />
              <ContentBook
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
                      <div className="p-2 cursor-pointer">
                        <div className="text-base font-light">Lời mở đầu</div>
                        <div className="text-sm text-text-secondary">Miễn phí</div>
                      </div>
                      <div className="p-2 cursor-pointer">
                        <div className="text-base font-light">Chương I: Đại học</div>
                        <div className="text-sm text-text-secondary">Miễn phí</div>
                      </div>
                      {toc?.current?.map((item) => (
                        <div className="p-2 cursor-pointer">
                          <div className="text-base font-light" onClick={() => {
                            setLocation(item.href);
                            setOpenDrawer(false);
                          }}>{item?.label}</div>
                          <Lock1 color="#E7000B" size={20}/>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="password">Change your password here.</TabsContent>
                </Tabs>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>
    )
}

export default ReadBook
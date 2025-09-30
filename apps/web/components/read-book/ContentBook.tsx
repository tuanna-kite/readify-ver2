"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Progress } from "@/components/ui/progress";
import type { Contents, Rendition } from "epubjs";
import { ReactReader } from '@/ultils/lib';
import { useReadProgress } from '@/hooks/useReadProgress';
import { IProduct } from '@/hooks/useProduct';
import { useAuthStore } from '@/store/useAuthStore';

interface ContentBookProps {
  location: string | number;
  book?: any;
  setLocation: React.Dispatch<React.SetStateAction<string | number>>;
  toc: React.MutableRefObject<any>;
  setOpenWakaModal: (value: boolean) => void
  detailBook?: IProduct
  readBook?: any
}

const ContentBook = ({
  location,
  setLocation,
  toc,
  book,
                       readBook,
                       detailBook,
                       setOpenWakaModal
}: ContentBookProps) => {
  const renditionRef = useRef<Rendition | undefined>(undefined);
  const bookRef = useRef<any>(null);
  const [progress, setProgress] = useState(0);
  const [currentChapter, setCurrentChapter] = useState(0); // Giả sử bắt đầu từ chương 1
  const {isAuthenticated} = useAuthStore();

  const {readProgressMutation} = useReadProgress();

  useEffect(() => {
    if (readBook) {
      renditionRef.current?.display(readBook.metadata.note)
      locationChanged(readBook.metadata.note)
    }
  }, [readBook]);

  const handleSaveLocationBook = (location: string) => {
    if (isAuthenticated) {
      readProgressMutation.mutate({
        productId: detailBook?.id,
        status: "IN_PROGRESS",
        metadata: {
          note: location,
        }
      });
    }
  }

  // Callback khi vị trí đọc thay đổi
  const locationChanged = (epubcifi: any) => {
    setLocation(epubcifi);

    // Cập nhật tiến độ
    if (bookRef.current && bookRef.current.locations) {
      const percentage = bookRef.current.locations.percentageFromCfi(epubcifi);
      if (!isNaN(percentage)) {
        setProgress(Math.floor(percentage * 100));
      }
    }
    handleSaveLocationBook(epubcifi);
  };

  const getRendition = (rendition: any) => {
    renditionRef.current = rendition;
    bookRef.current = rendition.book;
    // Chặn sự kiện click để next/prev
    rendition.on('click', (event: any) => {
      if (currentChapter >= 2) {
        // Lấy vị trí click
        const clientX = event.clientX;
        const viewportWidth = window.innerWidth;

        // Chặn click cả bên trái và bên phải (điều hướng)
        if (clientX > (viewportWidth * 2/3) || clientX < (viewportWidth * 1/3)) {
          event.preventDefault();
          return false;
        }
      }
    });

    // Theo dõi thay đổi chương
    rendition.on('relocated', (location: any) => {


      // Lấy thông tin về spine item hiện tại (thường là chương)
      const currentSpineItem = location.start.index;
      setCurrentChapter(currentSpineItem); // Cập nhật số chương hiện tại
    });

    // Tạo vị trí cho EPUB
    bookRef.current.ready.then(() => {
      bookRef.current.locations.generate(1000);
    });
  };

  // Kiểm tra xem có thể điều hướng không
  const canNavigate = currentChapter < 4;

  return (
    <div className="lg:mx-auto lg:w-[calc(100vw-300px)] w-full flex flex-col justify-between">
      <ReactReader
        url={book}
        location={location}
        showToc={false}
        nextPage={() => {
          if (renditionRef.current && canNavigate) {
            renditionRef.current.next();
          } else {
            setOpenWakaModal(true);
          }
        }}
        prevPage={() => {
          if (renditionRef.current) {
            renditionRef.current.prev();
          }
        }}
        tocChanged={(_toc) => (toc.current = _toc)}
        locationChanged={locationChanged}
        getRendition={getRendition}
        // Tắt tính năng swipe để ngăn người dùng vuốt để điều hướng
        swipeable={canNavigate}
      />
      <div className="bg-zinc-100 py-4 px-4 md:px-6 lg:px-40">
        <div className="flex justify-between items-center text-sm font-semibold text-text-secondary">
          <div>Lời mở đầu</div>
          <div>{progress}%</div>
        </div>
        <Progress value={progress} className="mt-3" />
      </div>
    </div>
  );
};

export default ContentBook;

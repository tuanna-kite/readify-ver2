"use client";

import React, { useRef, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { ReactReader } from "react-reader";
import type { Contents, Rendition } from "epubjs";

interface ContentBookProps {
  location: string | number;
  book?: any;
  setLocation: React.Dispatch<React.SetStateAction<string | number>>;
  toc: React.MutableRefObject<any>;
}

const ContentBook = ({
  location,
  setLocation,
  toc,
  book,
}: ContentBookProps) => {
  const [page, setPage] = useState<{ page: number; total: number } | null>(
    null,
  );
  const rendition = useRef<Rendition | undefined>(undefined);
  const [totalLocations, setTotalLocations] = useState(0);
  const [progress, setProgress] = useState(0);

  console.log("page---", page);
  console.log("location---", toc.current);

  return (
    <div className="lg:mx-auto lg:w-[calc(100vw-300px)] w-full flex flex-col justify-between">
      <ReactReader
        url={book}
        location={location}
        showToc={false}
        tocChanged={(_toc) => (toc.current = _toc)}
        locationChanged={(loc: string) => {
          setLocation(loc);
          if (totalLocations > 0) {
            // Lấy phần trăm tiến độ từ book.locations
            const percentage =
              rendition.current?.book.locations.percentageFromCfi(loc);
            if (percentage) {
              setProgress(Math.round(percentage * 100));
            }
          }
          if (rendition.current && toc.current) {
            const { displayed, href } = rendition.current.location.start;
            setPage({
              page: displayed.page,
              total: displayed.total,
            });
          }
        }}
        getRendition={(_rendition: Rendition) => {
          rendition.current = _rendition;
          _rendition.book.ready.then(() => {
            _rendition.book.locations.generate(1000).then(() => {
              // @ts-ignore
              setTotalLocations(_rendition.book.locations.total);
            });
          });
          _rendition.hooks.content.register((contents: Contents) => {
            // @ts-ignore - manager type is missing in epubjs Rendition
            _rendition.manager.container.style["scroll-behavior"] = "smooth";
          });
        }}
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

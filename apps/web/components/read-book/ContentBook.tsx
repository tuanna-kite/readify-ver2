"use client";

import React, { useMemo, useRef, useState } from "react";
import { CarouselApi } from "@/components/ui/carousel";
import { Progress } from "@/components/ui/progress";
import { ReactReader } from "react-reader";
import type { Contents, Rendition } from "epubjs";

interface ContentBookProps {
  location: string | number;
  setLocation: React.Dispatch<React.SetStateAction<string | number>>;
  toc: React.MutableRefObject<any>;
}

const ContentBook = (
  {
    location,
    setLocation,
    toc,
  }: ContentBookProps) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [page, setPage] = useState<{ page: number; total: number } | null>(
    null,
  );
  const rendition = useRef<Rendition | undefined>(undefined);

  const progress = useMemo(() => {
    if (page) {
      return (page?.page * 100) / page?.total;
    }
    return 0;
  }, [page]);

  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);
  return (
    <div className="lg:mx-auto lg:w-[calc(100vw-300px)] w-full flex flex-col justify-between">
      <ReactReader
        url="test.epub"
        title="Alice in wonderland'"
        location={location}
        showToc={false}
        tocChanged={(_toc) => (toc.current = _toc)}
        locationChanged={(loc: string) => {
          setLocation(loc);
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

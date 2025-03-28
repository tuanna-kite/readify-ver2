import Hero from "@/components/home/hero/Hero";
import BestSellers from "@/components/home/BestSellers";
import Trending from "@/components/home/Trending";
import ExclusiveContent from "@/components/home/ExclusiveContent";
import Recommendation from "@/components/home/Recommendation";
import Authors from "@/components/home/Authors";
import Testimonials from "@/components/home/Testimonials";
import NewReleases from "@/components/home/NewReleases";
import React from 'react';
import { Connect } from '@/components/home/Connect';
export default function Home() {
  return (
    <>
      <Hero />
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto px-4 md:px-6">
        <BestSellers />
        <Trending />
        <div className="md:py-16 py-8">
          <div className="flex md:flex-row flex-col gap-8 items-center justify-center h-full md:h-[320px]">
            <div className="w-full md:basis-2/3 bg-[#D9D9D9] rounded-xl md:rounded-3xl h-[320px] md:h-full"></div>
            <div className="w-full md::basis-1/3 bg-[#D9D9D9] rounded-xl md:rounded-3xl h-[320px] md:h-full"></div>
          </div>
        </div>
        <ExclusiveContent />
        <NewReleases />
        <Recommendation />
        <Authors />
        <Testimonials />
        {/*<Connect/>*/}
      </div>
    </>
  );
}

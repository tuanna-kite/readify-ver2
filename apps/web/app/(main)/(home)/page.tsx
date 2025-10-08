import Hero from "@/components/home/hero/Hero";
import BestSellers from "@/components/home/BestSellers";
import Trending from "@/components/home/Trending";
import ExclusiveContent from "@/components/home/ExclusiveContent";
import Recommendation from "@/components/home/Recommendation";
import Testimonials from "@/components/home/Testimonials";
import NewReleases from "@/components/home/NewReleases";
import { Connect } from "@/components/home/Connect";
import { Suspense } from "react";

export default function Home() {
  return (
    <Suspense fallback={<div className="p-6">Đang tải…</div>}>
      <Hero />
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto px-4 md:px-6">
        <BestSellers />
        <Trending />
        <ExclusiveContent />
        <NewReleases />
        <Recommendation />
        <Testimonials />
        <Connect />
      </div>
    </Suspense>
  );
}

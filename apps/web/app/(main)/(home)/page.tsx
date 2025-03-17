import Hero from "@/components/home/hero/Hero";
import BestSellers from "@/components/home/BestSellers";
import Trending from "@/components/home/Trending";
import ExclusiveContent from "@/components/home/ExclusiveContent";
import Recommendation from "@/components/home/Recommendation";
import Authors from "@/components/home/Authors";
import Testimonials from "@/components/home/Testimonials";
import NewReleases from "@/components/home/NewReleases";

export default function Home() {
  return (
    <>
      <Hero />
      <BestSellers />
      <Trending />
      <ExclusiveContent />
      <NewReleases />
      <Recommendation />
      <Authors />
      <Testimonials />
    </>
  );
}

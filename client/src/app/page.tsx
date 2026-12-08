import HeroSection from "@/components/layout/HeroSection";
import PopularArticles from "@/features/articles/components/PopularArticles";
import FeaturedArticles from "@/features/articles/components/FeaturedArticles";
import LatestArticles from "@/features/articles/components/LatestArticles";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PopularArticles />
      <LatestArticles />
      <FeaturedArticles />
    </>
  );
}

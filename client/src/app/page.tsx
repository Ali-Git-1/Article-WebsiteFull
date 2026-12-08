import HeroSection from "@/components/layout/HeroSection";
import PopularArticles from "@/features/articles/components/PopularArticles";
import LatestArticles from "@/features/articles/components/LatestArticles";
import FeaturedArticles from "@/features/articles/components/FeaturedArticles";
import ArticleCategories from "@/features/articles/components/ArticleCategories";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PopularArticles />
      <LatestArticles />
      <FeaturedArticles />
      <ArticleCategories />
    </>
  );
}

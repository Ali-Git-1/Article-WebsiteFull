import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import ArticleCard from "./ArticleCard";
import { articles } from "@/features/articles/data/articles";

const featuredArticleIds = ["2", "8", "10"];

const FeaturedArticles = () => {
  const featuredArticles = featuredArticleIds
    .map((id) => articles.find((article) => article.id === id))
    .filter((article) => article !== undefined);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <span className="mb-3 flex items-center gap-2 text-sm font-semibold text-purple-600">
            <Sparkles size={18} />
            پیشنهاد تحریریه
          </span>

          <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
            مقالات منتخب
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            مجموعه‌ای از مطالب ارزشمند که برای یادگیری بیشتر انتخاب کرده‌ایم.
          </p>
        </div>

        <Link
          href="/articles"
          className="hidden items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 sm:flex"
        >
          همه مقالات
          <ArrowLeft size={17} />
        </Link>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {featuredArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedArticles;

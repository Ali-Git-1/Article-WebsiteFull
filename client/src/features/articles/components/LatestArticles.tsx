import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import ArticleCard from "./ArticleCard";
import { articles } from "@/features/articles/data/articles";

const LatestArticles = () => {
  const latestArticles = [...articles]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <span className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-600">
            <Clock3 size={18} />
            تازه منتشر شده
          </span>

          <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
            جدیدترین مقالات
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            آخرین مطالب منتشرشده در دنیای برنامه‌نویسی و تکنولوژی.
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
        {latestArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
};

export default LatestArticles;

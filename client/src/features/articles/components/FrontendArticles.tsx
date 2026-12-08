import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";
import ArticleCard from "./ArticleCard";
import { articles } from "@/features/articles/data/articles";

const FrontendArticles = () => {
  const frontendArticles = articles
    .filter((article) => article.category === "فرانت‌اند")
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <span className="mb-3 flex items-center gap-2 text-sm font-semibold text-cyan-600">
            <Code2 size={18} />
            طراحی و توسعه رابط کاربری
          </span>

          <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
            دنیای فرانت‌اند
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            با جدیدترین مطالب React، Vue، Next.js و طراحی وب همراه شوید.
          </p>
        </div>

        <Link
          href="/categories/فرانت‌اند"
          className="hidden items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 sm:flex"
        >
          همه مقالات
          <ArrowLeft size={17} />
        </Link>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {frontendArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
};

export default FrontendArticles;

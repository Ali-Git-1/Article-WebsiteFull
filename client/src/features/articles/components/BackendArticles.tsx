import Link from "next/link";
import { ArrowLeft, Server } from "lucide-react";
import ArticleCard from "./ArticleCard";
import { articles } from "@/features/articles/data/articles";

const BackendArticles = () => {
  const backendArticles = articles
    .filter((article) => article.category === "بک‌اند")
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <span className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-600">
            <Server size={18} />
            قدرت پشت صحنه وب‌سایت‌ها
          </span>

          <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
            دنیای بک‌اند
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            با مفاهیم توسعه سرور، API و ساخت سیستم‌های قدرتمند آشنا شوید.
          </p>
        </div>

        <Link
          href="/categories/بک‌اند"
          className="hidden items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 sm:flex"
        >
          همه مقالات
          <ArrowLeft size={17} />
        </Link>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {backendArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
};

export default BackendArticles;

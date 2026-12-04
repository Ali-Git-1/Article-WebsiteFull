import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ArticleCard, { type Article } from "./ArticleCard";

const articles: Article[] = [
  {
    id: 1,
    title: "آشنایی با React و دنیای توسعه رابط کاربری",
    description:
      "با کتابخانه React آشنا شوید و اولین قدم‌های خود را در توسعه برنامه‌های مدرن بردارید.",
    category: "برنامه‌نویسی",
    readTime: 8,
    color: "from-blue-500 to-indigo-700",
  },
  {
    id: 2,
    title: "چرا TypeScript انتخاب مناسبی برای پروژه‌هاست؟",
    description:
      "مزایای استفاده از تایپ‌های ایستا و نقش آن‌ها در توسعه نرم‌افزارهای قابل نگهداری.",
    category: "تکنولوژی",
    readTime: 6,
    color: "from-cyan-500 to-blue-700",
  },
  {
    id: 3,
    title: "آشنایی با Node.js و توسعه سمت سرور",
    description:
      "یاد بگیرید چگونه با Node.js سرویس‌های سمت سرور و APIهای قدرتمند بسازید.",
    category: "بک‌اند",
    readTime: 10,
    color: "from-emerald-500 to-green-700",
  },
];

const FeaturedArticles = () => {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <span className="mb-3 block text-sm font-semibold text-blue-600">
            تازه‌های دنیای دانش
          </span>

          <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
            مقالات منتخب
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            جدیدترین مطالب آموزشی و تخصصی را دنبال کنید.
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
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedArticles;

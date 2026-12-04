import { articles } from "@/features/articles/data/articles";
import ArticleCard from "@/features/articles/components/ArticleCard";

export default function ArticlesPage() {
  return (
    <section className="mx-auto min-h-screen max-w-7xl px-5 py-20">
      <div className="mb-12">
        <span className="mb-3 block text-sm font-semibold text-blue-600">
          کتابخانه مقالات
        </span>

        <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
          تمام مقالات
        </h1>

        <p className="mt-4 text-gray-500">
          جدیدترین مقالات آموزشی و تخصصی را مطالعه کنید.
        </p>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/features/articles/data/articles";
import ArticleCard from "@/features/articles/components/ArticleCard";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

const categoryMap: Record<string, string> = {
  frontend: "فرانت‌اند",
  backend: "بک‌اند",
  database: "پایگاه داده",
  programming: "برنامه‌نویسی",
  "web-design": "طراحی وب",
  security: "امنیت",
  "developer-tools": "ابزارهای توسعه",
  "web-development": "توسعه وب",
};

export function generateStaticParams() {
  return Object.keys(categoryMap).map((category) => ({
    category,
  }));
}

const CategoryPage = async ({ params }: CategoryPageProps) => {
  const { category } = await params;
  const decodedCategory = categoryMap[category];

  if (!decodedCategory) {
    notFound();
  }

  const categoryArticles = articles.filter(
    (article) => article.category === decodedCategory,
  );

  if (categoryArticles.length === 0) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-16">
      <Link
        href="/articles"
        className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-blue-600"
      >
        <ArrowRight size={17} />
        بازگشت به مقالات
      </Link>

      <div className="mb-10">
        <span className="text-sm font-semibold text-blue-600">
          دسته‌بندی مقالات
        </span>

        <h1 className="mt-3 text-3xl font-extrabold text-gray-900">
          {decodedCategory}
        </h1>

        <p className="mt-3 text-gray-500">
          {categoryArticles.length} مقاله در این دسته‌بندی منتشر شده است.
        </p>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {categoryArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </main>
  );
};

export default CategoryPage;

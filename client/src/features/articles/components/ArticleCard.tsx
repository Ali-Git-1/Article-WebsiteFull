import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock3, CalendarDays } from "lucide-react";
import ArticleActions from "./ArticleActions";
import type { Article } from "@/types/article";

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-500 to-indigo-700">
        {article.image ? (
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-6xl font-bold text-white/20">
              {article.category.charAt(0)}
            </span>
          </div>
        )}

        <Link
          href={`/categories/${encodeURIComponent(article.category)}`}
          className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800 transition hover:bg-blue-600 hover:text-white"
        >
          {article.category}
        </Link>
      </div>

      <div className="p-6">
        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Clock3 size={15} />
            {article.readTime} دقیقه مطالعه
          </span>

          <span className="flex items-center gap-1">
            <CalendarDays size={15} />
            {article.createdAt}
          </span>
        </div>

        <h3 className="mb-3 text-lg font-bold leading-8 text-gray-900 transition group-hover:text-blue-600">
          {article.title}
        </h3>

        <p className="mb-6 line-clamp-2 text-sm leading-7 text-gray-500">
          {article.description}
        </p>

        <div className="mb-5">
          <ArticleActions articleId={article.id} />
        </div>

        <Link
          href={`/articles/${article.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3"
        >
          ادامه مطلب
          <ArrowLeft size={16} />
        </Link>
      </div>
    </article>
  );
};

export default ArticleCard;

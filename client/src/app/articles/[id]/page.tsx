import { notFound } from "next/navigation";
import { articles } from "@/features/articles/data/articles";
import { Clock3 } from "lucide-react";
import ArticleActions from "@/features/articles/components/ArticleActions";
import Image from "next/image";

export function generateStaticParams() {
  return articles.map((article) => ({
    id: article.id,
  }));
}

interface ArticlePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;

  const article = articles.find((item) => item.id === id);

  if (!article) {
    notFound();
  }

  return (
    <article className="mx-auto min-h-screen max-w-4xl px-5 py-20">
      <div className="mb-8">
        <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
          {article.category}
        </span>

        <h1 className="mb-6 mt-6 text-3xl font-extrabold leading-relaxed text-gray-900 md:text-5xl">
          {article.title}
        </h1>

        <p className="text-lg leading-9 text-gray-500">{article.description}</p>
      </div>

      <div className="mb-10 flex flex-wrap items-center gap-5 border-y border-gray-200 py-5 text-sm text-gray-500">
        <span>{article.author.name}</span>

        <span className="flex items-center gap-2">
          <Clock3 size={17} />
          {article.readTime} دقیقه مطالعه
        </span>

        <span>{article.createdAt}</span>
      </div>

      {article.image && (
        <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      )}

      <div className="mb-8">
        <ArticleActions articleId={article.id} />
      </div>

      <div className="prose prose-lg max-w-none text-gray-700">
        <p className="leading-10">{article.content}</p>
      </div>
    </article>
  );
}

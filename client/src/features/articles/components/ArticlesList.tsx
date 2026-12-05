"use client";

import { useMemo, useState } from "react";
import ArticleCard from "./ArticleCard";
import ArticleFilters from "./ArticleFilters";
import type { Article } from "@/types/article";

interface ArticlesListProps {
  articles: Article[];
}

const ArticlesList = ({ articles }: ArticlesListProps) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");

  const categories = useMemo(
    () => [...new Set(articles.map((article) => article.category))],
    [articles],
  );

  const filteredArticles = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    const result = articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchTerm) ||
        article.description.toLowerCase().includes(searchTerm);

      const matchesCategory =
        category === "all" || article.category === category;

      return matchesSearch && matchesCategory;
    });

    return result.sort((a, b) => {
      switch (sort) {
        case "oldest":
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );

        case "most-read":
          return b.readTime - a.readTime;

        case "least-read":
          return a.readTime - b.readTime;

        case "newest":
        default:
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
      }
    });
  }, [articles, search, category, sort]);

  return (
    <>
      <ArticleFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          تعداد مقالات: {filteredArticles.length}
        </p>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-500"
        >
          <option value="newest">جدیدترین مقالات</option>
          <option value="oldest">قدیمی‌ترین مقالات</option>
          <option value="most-read">بیشترین زمان مطالعه</option>
          <option value="least-read">کمترین زمان مطالعه</option>
        </select>
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 py-20 text-center">
          <h3 className="mb-3 text-xl font-bold text-gray-800">
            مقاله‌ای پیدا نشد!
          </h3>

          <p className="text-sm text-gray-500">
            عبارت جستجو یا دسته‌بندی انتخاب‌شده را تغییر دهید.
          </p>
        </div>
      )}
    </>
  );
};

export default ArticlesList;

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

  const categories = useMemo(
    () => [...new Set(articles.map((article) => article.category))],
    [articles],
  );

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const searchTerm = search.trim().toLowerCase();

      const matchesSearch =
        article.title.toLowerCase().includes(searchTerm) ||
        article.description.toLowerCase().includes(searchTerm);

      const matchesCategory =
        category === "all" || article.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [articles, search, category]);

  return (
    <>
      <ArticleFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        categories={categories}
      />

      <div className="mb-6 text-sm text-gray-500">
        تعداد مقالات: {filteredArticles.length}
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

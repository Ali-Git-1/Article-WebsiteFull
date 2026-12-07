"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";

interface ArticleActionsProps {
  articleId: string;
}

export default function ArticleActions({ articleId }: ArticleActionsProps) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedArticles: string[] = JSON.parse(
      localStorage.getItem("article-website-saved-articles") || "[]",
    );

    setIsSaved(savedArticles.includes(articleId));

    const readArticles: string[] = JSON.parse(
      localStorage.getItem("article-website-read-articles") || "[]",
    );

    if (!readArticles.includes(articleId)) {
      readArticles.push(articleId);

      localStorage.setItem(
        "article-website-read-articles",
        JSON.stringify(readArticles),
      );

      window.dispatchEvent(new Event("article-activity-change"));
    }
  }, [articleId]);

  const toggleSave = () => {
    const savedArticles: string[] = JSON.parse(
      localStorage.getItem("article-website-saved-articles") || "[]",
    );

    let updatedArticles: string[];

    if (savedArticles.includes(articleId)) {
      updatedArticles = savedArticles.filter((id) => id !== articleId);
    } else {
      updatedArticles = [...savedArticles, articleId];
    }

    localStorage.setItem(
      "article-website-saved-articles",
      JSON.stringify(updatedArticles),
    );

    setIsSaved(updatedArticles.includes(articleId));

    window.dispatchEvent(new Event("article-activity-change"));
  };

  return (
    <button
      type="button"
      onClick={toggleSave}
      className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
        isSaved
          ? "bg-blue-600 text-white hover:bg-blue-700"
          : "border border-gray-200 bg-white text-gray-700 hover:border-blue-500 hover:text-blue-600"
      }`}
    >
      {isSaved ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
      {isSaved ? "حذف از ذخیره‌شده‌ها" : "ذخیره مقاله"}
    </button>
  );
}

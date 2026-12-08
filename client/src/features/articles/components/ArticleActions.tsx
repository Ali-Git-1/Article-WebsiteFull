"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom"; //
import { Bookmark, BookmarkCheck, CheckCircle2, Trash2 } from "lucide-react";

interface ArticleActionsProps {
  articleId: string;
}

type Notification = {
  message: string;
  type: "success" | "remove" | "warning";
} | null;

export default function ArticleActions({ articleId }: ArticleActionsProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [notification, setNotification] = useState<Notification>(null);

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

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  const toggleSave = () => {
    const loggedInUser = localStorage.getItem("article-website-user");

    if (!loggedInUser) {
      setNotification({
        type: "warning",
        message:
          "برای ذخیره مقالات ابتدا وارد حساب کاربری شوید یا ثبت‌نام کنید.",
      });
      return;
    }

    const savedArticles: string[] = JSON.parse(
      localStorage.getItem("article-website-saved-articles") || "[]",
    );

    const wasSaved = savedArticles.includes(articleId);

    const updatedArticles = wasSaved
      ? savedArticles.filter((id) => id !== articleId)
      : [...savedArticles, articleId];

    localStorage.setItem(
      "article-website-saved-articles",
      JSON.stringify(updatedArticles),
    );

    setIsSaved(!wasSaved);

    setNotification({
      type: wasSaved ? "remove" : "success",
      message: wasSaved
        ? "مقاله از ذخیره‌شده‌ها حذف شد."
        : "مقاله با موفقیت ذخیره شد.",
    });

    window.dispatchEvent(new Event("article-activity-change"));
  };

  const notificationElement = notification ? (
    <div
      role="status"
      className={`fixed top-24 left-4 z-[9999] flex max-w-[calc(100vw-40px)] items-center gap-3 rounded-2xl border bg-white px-5 py-4 shadow-2xl animate-in slide-in-from-top-5 fade-in duration-300 ${
        notification.type === "success"
          ? "border-green-200 bg-green-50 shadow-green-100/60"
          : notification.type === "warning"
            ? "border-amber-200 bg-amber-50 shadow-amber-100/60"
            : "border-red-200 bg-red-50 shadow-red-100/60"
      }`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
          notification.type === "success"
            ? "bg-green-100 text-green-600"
            : "bg-red-100 text-red-600"
        }`}
      >
        {notification.type === "success" ? (
          <CheckCircle2 size={24} />
        ) : notification.type === "warning" ? (
          <Bookmark size={23} />
        ) : (
          <Trash2 size={23} />
        )}
      </div>

      <div>
        <p
          className={`font-bold ${
            notification.type === "success" ? "text-green-800" : "text-red-800"
          }`}
        >
          {notification.type === "success"
            ? "ذخیره با موفقیت انجام شد!"
            : notification.type === "warning"
              ? "ابتدا وارد حساب کاربری شوید!"
              : "مقاله حذف شد!"}
        </p>
        <p className="mt-1 text-sm text-gray-600">{notification.message}</p>
      </div>
    </div>
  ) : null;

  return (
    <>
      {typeof document !== "undefined"
        ? createPortal(notificationElement, document.body)
        : null}

      <button
        type="button"
        onClick={toggleSave}
        className={`flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
          isSaved
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "border border-gray-200 bg-white text-gray-700 hover:border-blue-500 hover:text-blue-600"
        }`}
      >
        {isSaved ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
        {isSaved ? "حذف از ذخیره‌شده‌ها" : "ذخیره مقاله"}
      </button>
    </>
  );
}

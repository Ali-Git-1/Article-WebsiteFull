"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, BookOpen, X } from "lucide-react";
import { articles } from "@/features/articles/data/articles";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
  } | null>(null);

  useEffect(() => {
    const updateUser = () => {
      const savedUser = localStorage.getItem("article-website-user");

      if (savedUser) {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
      } else {
        setCurrentUser(null);
      }
    };

    updateUser();

    window.addEventListener("auth-change", updateUser);

    return () => {
      window.removeEventListener("auth-change", updateUser);
    };
  }, [pathname]);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return [];

    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-7 w-7 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">
            Article<span className="text-blue-600">Website</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            خانه
          </Link>
          <Link
            href="/articles"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            مقالات
          </Link>
          <Link
            href="/articles"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            دسته‌بندی‌ها
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            درباره ما
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={isSearchOpen ? "بستن جستجو" : "جستجو"}
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="rounded-full p-2 text-gray-600 transition hover:bg-gray-100"
          >
            {isSearchOpen ? <X size={21} /> : <Search size={21} />}
          </button>
          <Link
            onClick={() => setIsMenuOpen(false)}
            href={currentUser ? "/profile" : "/login"}
            className="block rounded-lg px-3 py-3 text-sm font-medium text-blue-600 hover:bg-blue-50"
          >
            {currentUser ? currentUser.name : "ورود / ثبت‌نام"}
          </Link>

          <button
            type="button"
            aria-label="باز کردن منو"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 text-gray-700 md:hidden"
          >
            <Menu size={23} />
          </button>
        </div>
      </div>

      {isSearchOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5">
          <div className="relative mx-auto max-w-3xl">
            <div className="flex items-center gap-3 rounded-xl border border-gray-300 px-4 py-3 focus-within:border-blue-500">
              <Search size={20} className="shrink-0 text-gray-400" />
              <input
                autoFocus
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="عنوان، موضوع یا دسته‌بندی مقاله را جستجو کنید..."
                className="w-full bg-transparent text-sm text-gray-800 outline-none"
              />
            </div>

            {searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                {searchResults.length > 0 ? (
                  searchResults.map((article) => (
                    <Link
                      key={article.id}
                      href={`/articles/${article.id}`}
                      onClick={closeSearch}
                      className="block rounded-lg p-3 transition hover:bg-blue-50"
                    >
                      <span className="text-xs text-blue-600">
                        {article.category}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-gray-800">
                        {article.title}
                      </p>
                    </Link>
                  ))
                ) : (
                  <p className="p-4 text-center text-sm text-gray-500">
                    مقاله‌ای با این عبارت پیدا نشد.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {isMenuOpen && (
        <nav className="space-y-1 border-t border-gray-100 bg-white px-5 py-4 md:hidden">
          <Link
            onClick={() => setIsMenuOpen(false)}
            href="/"
            className="block rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            خانه
          </Link>
          <Link
            onClick={() => setIsMenuOpen(false)}
            href="/articles"
            className="block rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            مقالات
          </Link>
          <Link
            onClick={() => setIsMenuOpen(false)}
            href="/articles"
            className="block rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            دسته‌بندی‌ها
          </Link>
          <Link
            onClick={() => setIsMenuOpen(false)}
            href="/about"
            className="block rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            درباره ما
          </Link>
          <Link
            href={currentUser ? "/profile" : "/login"}
            className="hidden rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 sm:block"
          >
            {currentUser ? currentUser.name : "ورود / ثبت‌نام"}
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;

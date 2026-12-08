"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  BookOpen,
  X,
  ChevronDown,
  Monitor,
  Server,
  Database,
  Code2,
  Palette,
  ShieldCheck,
  Wrench,
  Globe,
} from "lucide-react";

import { articles } from "@/features/articles/data/articles";

const categoryIcons: Record<string, React.ElementType> = {
  فرانت‌اند: Monitor,
  بک‌اند: Server,
  "پایگاه داده": Database,
  برنامه‌نویسی: Code2,
  "طراحی وب": Palette,
  امنیت: ShieldCheck,
  "ابزارهای توسعه": Wrench,
  "توسعه وب": Globe,
};

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);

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

  const categories = useMemo(
    () => [...new Set(articles.map((article) => article.category))],
    [],
  );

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

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsCategoriesOpen(false);
    setIsMobileCategoriesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link href="/" onClick={closeMenus} className="flex items-center gap-2">
          <BookOpen className="h-7 w-7 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">
            Article<span className="text-blue-600">Website</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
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

          <div
            className="relative"
            onMouseEnter={() => setIsCategoriesOpen(true)}
            onMouseLeave={() => setIsCategoriesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              aria-expanded={isCategoriesOpen}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 transition hover:text-blue-600"
            >
              دسته‌بندی‌ها
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  isCategoriesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isCategoriesOpen && (
              <div className="absolute right-0 top-full z-50 w-72 pt-5">
                <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-xl">
                  <p className="mb-2 px-3 py-2 text-xs font-bold text-gray-400">
                    موضوع مورد علاقه‌ات رو انتخاب کن
                  </p>

                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((category) => {
                      const Icon = categoryIcons[category] || Code2;

                      return (
                        <Link
                          key={category}
                          href={`/categories/${encodeURIComponent(category)}`}
                          onClick={closeMenus}
                          className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Icon size={17} />
                          <span>{category}</span>
                        </Link>
                      );
                    })}
                  </div>

                  <Link
                    href="/articles"
                    onClick={closeMenus}
                    className="mt-2 flex items-center justify-center rounded-xl bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                  >
                    مشاهده همه مقالات
                  </Link>
                </div>
              </div>
            )}
          </div>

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
            onClick={closeMenus}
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
            {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Search */}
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

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="space-y-1 border-t border-gray-100 bg-white px-5 py-4 md:hidden">
          <Link
            onClick={closeMenus}
            href="/"
            className="block rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            خانه
          </Link>

          <Link
            onClick={closeMenus}
            href="/articles"
            className="block rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            مقالات
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileCategoriesOpen(!isMobileCategoriesOpen)}
            aria-expanded={isMobileCategoriesOpen}
            className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            دسته‌بندی‌ها
            <ChevronDown
              size={17}
              className={`transition-transform duration-200 ${
                isMobileCategoriesOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isMobileCategoriesOpen && (
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-gray-50 p-2">
              {categories.map((category) => {
                const Icon = categoryIcons[category] || Code2;

                return (
                  <Link
                    key={category}
                    href={`/categories/${encodeURIComponent(category)}`}
                    onClick={closeMenus}
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-xs text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Icon size={16} />
                    {category}
                  </Link>
                );
              })}
            </div>
          )}

          {isMobileCategoriesOpen && (
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-gray-50 p-2">
              {categories.map((category) => {
                const Icon = categoryIcons[category] || Code2;

                return (
                  <Link
                    key={category}
                    href={`/categories/${encodeURIComponent(category)}`}
                    onClick={closeMenus}
                    className="flex items-center gap-2 rounded-lg px-3 py-3 text-xs text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Icon size={16} />
                    {category}
                  </Link>
                );
              })}
            </div>
          )}

          <Link
            onClick={closeMenus}
            href="/about"
            className="block rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
          >
            درباره ما
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;

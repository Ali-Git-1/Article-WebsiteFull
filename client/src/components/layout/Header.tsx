import Link from "next/link";
import { Search, Menu, BookOpen } from "lucide-react";

const Header = () => {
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
            href="/categories"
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
            aria-label="جستجو"
            className="rounded-full p-2 text-gray-600 transition hover:bg-gray-100"
          >
            <Search size={21} />
          </button>

          <button className="hidden rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 sm:block">
            ورود / ثبت‌نام
          </button>

          <button
            aria-label="باز کردن منو"
            className="rounded-lg p-2 text-gray-700 md:hidden"
          >
            <Menu size={23} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

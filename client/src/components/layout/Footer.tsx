import Link from "next/link";
import { BookOpen, ArrowUpLeft, Code2, Layers3, Sparkles } from "lucide-react";

const categories = [
  { title: "فرانت‌اند", slug: "frontend" },
  { title: "بک‌اند", slug: "backend" },
  { title: "پایگاه داده", slug: "database" },
  { title: "برنامه‌نویسی", slug: "programming" },
  { title: "طراحی وب", slug: "web-design" },
  { title: "امنیت", slug: "security" },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950 text-white">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-10 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Main Footer */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-6 inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20">
                <BookOpen size={23} />
              </div>

              <span className="text-xl font-extrabold tracking-tight">
                Article<span className="text-blue-500">Website</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-8 text-slate-400">
              دنیایی از دانش، تجربه و یادگیری در حوزه فناوری و برنامه‌نویسی.
              همراه ما باشید و قدم‌به‌قدم دانش خود را گسترش دهید.
            </p>

            <a
              href="https://github.com/Ali-Git-1/Article-WebsiteFull"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 text-slate-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
            >
              <Code2 size={19} />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 flex items-center gap-2 text-base font-bold">
              <Layers3 size={18} className="text-blue-500" />
              دسترسی سریع
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              {[
                { title: "صفحه اصلی", href: "/" },
                { title: "تمام مقالات", href: "/articles" },
                { title: "درباره ما", href: "/about" },
                { title: "ورود به حساب", href: "/login" },
                { title: "ثبت‌نام", href: "/register" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 transition hover:text-blue-400"
                  >
                    <ArrowUpLeft
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-7 flex items-center gap-2 text-base font-bold">
              <Code2 size={18} className="text-blue-500" />
              دسته‌بندی مقالات
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="group inline-flex items-center gap-2 transition hover:text-blue-400"
                  >
                    <ArrowUpLeft
                      size={14}
                      className="opacity-0 transition group-hover:opacity-100"
                    />
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-7 flex items-center gap-2 text-base font-bold">
              <Sparkles size={18} className="text-blue-500" />
              درباره وب‌سایت
            </h3>

            <p className="text-sm leading-8 text-slate-400">
              Article Website یک پروژه نمونه‌کار با هدف نمایش قابلیت‌های طراحی و
              توسعه وب‌سایت‌های محتوایی مدرن است.
            </p>

            <Link
              href="/articles"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:gap-3 hover:text-blue-300"
            >
              شروع مطالعه مقالات
              <ArrowUpLeft size={17} />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 py-7 text-center sm:flex-row sm:text-right">
          <p className="text-xs leading-6 text-slate-500">
            © 2026 Article Website. تمامی حقوق محفوظ است.
          </p>

          <p className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            ساخته‌شده با علاقه به دنیای برنامه‌نویسی
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

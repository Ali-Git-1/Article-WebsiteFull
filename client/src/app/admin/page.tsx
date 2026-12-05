import Link from "next/link";
import {
  FileText,
  Users,
  Eye,
  MessageSquare,
  Plus,
  ArrowLeft,
  TrendingUp,
  Clock,
  LayoutDashboard,
  Settings,
} from "lucide-react";

import { articles } from "@/features/articles/data/articles";

const stats = [
  {
    title: "مجموع مقالات",
    value: "۱۲۸",
    icon: FileText,
    color: "bg-blue-100 text-blue-600",
    change: "+۱۲٪",
  },
  {
    title: "کاربران",
    value: "۲,۴۵۰",
    icon: Users,
    color: "bg-purple-100 text-purple-600",
    change: "+۸٪",
  },
  {
    title: "بازدیدها",
    value: "۱۸,۶۲۰",
    icon: Eye,
    color: "bg-green-100 text-green-600",
    change: "+۲۱٪",
  },
  {
    title: "دیدگاه‌ها",
    value: "۳۸۶",
    icon: MessageSquare,
    color: "bg-orange-100 text-orange-600",
    change: "+۵٪",
  },
];

const menuItems = [
  { title: "داشبورد", href: "/admin", icon: LayoutDashboard },
  { title: "مدیریت مقالات", href: "/admin/articles", icon: FileText },
  { title: "مدیریت کاربران", href: "/admin/users", icon: Users },
  { title: "تنظیمات", href: "/admin/settings", icon: Settings },
];

export default function AdminDashboardPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">داشبورد مدیریت</h1>
          <p className="mt-2 text-sm text-gray-500">
            مدیریت و بررسی عملکرد وب‌سایت
          </p>
        </div>

        <Link
          href="/admin/articles"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          افزودن مقاله جدید
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="mb-4 px-3 text-xs font-semibold text-gray-400">
            منوی مدیریت
          </p>

          <nav className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    index === 0
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                  }`}
                >
                  <Icon size={19} />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={23} />
                    </div>

                    <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                      <TrendingUp size={14} />
                      {stat.change}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="mt-2 text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Recent Articles */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  آخرین مقالات
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  فهرست آخرین مقالات ثبت‌شده در سایت
                </p>
              </div>

              <Link
                href="/admin/articles"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                مشاهده همه
                <ArrowLeft size={16} />
              </Link>
            </div>

            <div className="divide-y divide-gray-100">
              {articles.map((article) => (
                <div
                  key={article.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-blue-600">
                      {article.category}
                    </span>

                    <h3 className="mt-2 truncate font-semibold text-gray-900">
                      {article.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <Clock size={14} />
                      {article.createdAt}
                    </p>
                  </div>

                  <Link
                    href={`/articles/${article.id}`}
                    className="shrink-0 rounded-lg bg-gray-100 px-4 py-2 text-center text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    مشاهده مقاله
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Access */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/admin/articles"
              className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                  <FileText size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">مدیریت مقالات</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    مشاهده و ویرایش مقالات
                  </p>
                </div>
              </div>

              <ArrowLeft size={18} className="text-gray-400" />
            </Link>

            <Link
              href="/admin/users"
              className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-purple-300 hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                  <Users size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    مدیریت کاربران
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    مشاهده کاربران سایت
                  </p>
                </div>
              </div>

              <ArrowLeft size={18} className="text-gray-400" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

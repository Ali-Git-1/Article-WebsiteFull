"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { articles } from "@/features/articles/data/articles";
import {
  User,
  Mail,
  CalendarDays,
  BookOpen,
  Bookmark,
  FileText,
  Settings,
  LogOut,
  Edit3,
  Camera,
  CheckCircle,
  AlertTriangle,
  X,
} from "lucide-react";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter();
  const [notification, setNotification] = useState("");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [savedArticles, setSavedArticles] = useState<typeof articles>([]);
  const [readCount, setReadCount] = useState(0);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  useEffect(() => {
    const savedUser = localStorage.getItem("article-website-user");

    if (!savedUser) {
      router.replace("/login");
      return;
    }

    const user = JSON.parse(savedUser);
    setName(user.name || "");
    setEmail(user.email || "");
    if (sessionStorage.getItem("article-website-login-success")) {
      setNotification("با موفقیت وارد حساب کاربری شدید.");
      sessionStorage.removeItem("article-website-login-success");
    }
  }, [router]);

  useEffect(() => {
    const updateActivity = () => {
      const savedIds: string[] = JSON.parse(
        localStorage.getItem("article-website-saved-articles") || "[]",
      );

      const readIds: string[] = JSON.parse(
        localStorage.getItem("article-website-read-articles") || "[]",
      );

      setSavedArticles(
        articles.filter((article) => savedIds.includes(article.id)),
      );

      setReadCount(readIds.length);
    };

    updateActivity();

    window.addEventListener("article-activity-change", updateActivity);

    return () => {
      window.removeEventListener("article-activity-change", updateActivity);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("article-website-user");
    window.dispatchEvent(new Event("auth-change"));
    router.push("/login");
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      {showLogoutConfirm && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-200 px-4"
          onClick={() => setShowLogoutConfirm(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl animate-in zoom-in-95 duration-300"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertTriangle size={26} />
              </div>
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="rounded-full p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
                aria-label="بستن"
              >
                <X size={18} />
              </button>
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              خروج از حساب کاربری
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              آیا مطمئن هستید که می‌خواهید از حساب کاربری خود خارج شوید؟ برای
              دسترسی مجدد باید دوباره وارد شوید.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                انصراف
              </button>
              <button
                onClick={() => {
                  setShowLogoutConfirm(false);
                  handleLogout();
                }}
                className="flex-1 rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                بله، خارج شو
              </button>
            </div>
          </div>
        </div>
      )}
      {notification && (
        <div className="fixed left-5 top-24 z-[100] flex items-center gap-3 rounded-2xl border border-green-200 bg-white px-5 py-4 shadow-2xl shadow-green-100/50 animate-in slide-in-from-left-5 fade-in duration-300">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle size={22} />
          </div>

          <div>
            <p className="font-bold text-gray-900">عملیات موفق!</p>
            <p className="mt-1 text-sm text-gray-500">{notification}</p>
          </div>
        </div>
      )}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">پروفایل کاربری</h1>
        <p className="mt-2 text-gray-500">
          مدیریت اطلاعات و فعالیت‌های حساب کاربری
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Profile Information */}
        <div className="space-y-6 lg:col-span-1">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <User size={48} />

                <button
                  type="button"
                  aria-label="تغییر تصویر پروفایل"
                  onClick={() => alert("تغییر تصویر در نسخه نمایشی فعال نیست.")}
                  className="absolute bottom-0 right-0 rounded-full bg-blue-600 p-2 text-white transition hover:bg-blue-700"
                >
                  <Camera size={15} />
                </button>
              </div>

              <h2 className="text-xl font-bold text-gray-900">{name}</h2>
              <p className="mt-1 text-sm text-gray-500">{email}</p>

              <span className="mt-3 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                عضو نمونه
              </span>
            </div>

            <div className="space-y-4 border-t border-gray-100 pt-5">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <CalendarDays size={18} className="text-gray-400" />
                عضویت: آذر ۱۴۰۵
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail size={18} className="text-gray-400" />
                {email}
              </div>
            </div>

            <button
              onClick={() => setIsEditing(!isEditing)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-600 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              <Edit3 size={17} />
              {isEditing ? "بستن ویرایش" : "ویرایش اطلاعات"}
            </button>

            {isEditing && (
              <div className="mt-5 space-y-4 border-t border-gray-100 pt-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    نام و نام خانوادگی
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-left outline-none focus:border-blue-500"
                    dir="ltr"
                  />
                </div>

                <button
                  onClick={() => {
                    const savedUser = localStorage.getItem(
                      "article-website-user",
                    );

                    if (savedUser) {
                      const user = JSON.parse(savedUser);

                      const updatedUser = {
                        ...user,
                        name: name.trim(),
                        email: email.trim().toLowerCase(),
                      };

                      localStorage.setItem(
                        "article-website-account",
                        JSON.stringify(updatedUser),
                      );

                      localStorage.setItem(
                        "article-website-user",
                        JSON.stringify(updatedUser),
                      );

                      setName(updatedUser.name);
                      setEmail(updatedUser.email);

                      window.dispatchEvent(new Event("auth-change"));
                      setNotification("تغییرات پروفایل با موفقیت ذخیره شد.");
                    }

                    setIsEditing(false);
                  }}
                  className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  ذخیره تغییرات
                </button>
              </div>
            )}

            <button
              onClick={() => setShowLogoutConfirm(true)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={17} />
              خروج از حساب
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="space-y-8 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <FileText className="mb-4 text-blue-600" size={25} />
              <p className="text-sm text-gray-500">مقالات منتشرشده</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">
                {articles.length}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <Bookmark className="mb-4 text-purple-600" size={25} />
              <p className="text-sm text-gray-500">مقالات ذخیره‌شده</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">
                {savedArticles.length}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <BookOpen className="mb-4 text-green-600" size={25} />
              <p className="text-sm text-gray-500">مطالعه‌شده</p>
              <p className="mt-2 text-2xl font-bold text-gray-900">
                {readCount}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  مقالات ذخیره‌شده
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  مقالاتی که برای مطالعه بعدی انتخاب کرده‌اید
                </p>
              </div>

              <Bookmark className="text-blue-600" size={24} />
            </div>

            <div className="space-y-4">
              {savedArticles.length > 0 ? (
                savedArticles.map((article) => (
                  <div
                    key={article.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-blue-200 sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="text-xs font-medium text-blue-600">
                        {article.category}
                      </span>

                      <h3 className="mt-2 font-semibold text-gray-900">
                        {article.title}
                      </h3>

                      <p className="mt-2 text-xs text-gray-500">
                        زمان مطالعه: {article.readTime} دقیقه
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/articles/${article.id}`}
                        className="rounded-lg bg-blue-50 px-4 py-2 text-center text-sm font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        مطالعه مقاله
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          const updatedIds = savedArticles
                            .filter((item) => item.id !== article.id)
                            .map((item) => item.id);

                          localStorage.setItem(
                            "article-website-saved-articles",
                            JSON.stringify(updatedIds),
                          );

                          window.dispatchEvent(
                            new Event("article-activity-change"),
                          );
                        }}
                        className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-gray-300 py-10 text-center">
                  <Bookmark size={35} className="mx-auto text-gray-300" />

                  <p className="mt-3 font-semibold text-gray-700">
                    هنوز مقاله‌ای ذخیره نکرده‌اید
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    مقالات موردعلاقه‌تان را ذخیره کنید تا اینجا نمایش داده شوند.
                  </p>

                  <Link
                    href="/articles"
                    className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    مشاهده مقالات
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/articles"
              className="mt-6 flex items-center justify-center rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 transition hover:border-blue-500 hover:text-blue-600"
            >
              مشاهده همه مقالات
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Settings className="text-gray-500" size={22} />
              <div>
                <h2 className="font-bold text-gray-900">تنظیمات حساب</h2>
                <p className="mt-1 text-sm text-gray-500">
                  مدیریت تنظیمات و اطلاعات حساب کاربری
                </p>
              </div>
            </div>

            <button
              onClick={() => alert("تنظیمات حساب در نسخه نمایشی است.")}
              className="mt-5 w-full rounded-xl bg-gray-100 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-200"
            >
              مدیریت تنظیمات
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

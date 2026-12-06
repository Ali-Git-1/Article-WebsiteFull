"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Mail, Lock, Eye, EyeOff } from "lucide-react";

const LoginPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);

    const email = String(formData.get("email")).trim();
    const password = String(formData.get("password"));

    const savedUser = localStorage.getItem("article-website-account");

    if (!savedUser) {
      setError("ابتدا باید در وب‌سایت ثبت‌نام کنید.");
      return;
    }

    const user = JSON.parse(savedUser);

    if (user.email !== email || user.password !== password) {
      setError("ایمیل یا رمز عبور اشتباه است.");
      return;
    }

    localStorage.setItem("article-website-user", JSON.stringify(user));
    window.dispatchEvent(new Event("auth-change"));
    sessionStorage.setItem("article-website-login-success", "1");
    router.push("/profile");
  };

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-xl sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <BookOpen size={32} />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-gray-900">
            خوش برگشتید!
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            برای ورود به حساب کاربری خود اطلاعات زیر را وارد کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              ایمیل
            </label>

            <div className="relative">
              <Mail
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />

              <input
                id="email"
                name="email"
                type="email"
                placeholder="example@email.com"
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-11 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              رمز عبور
            </label>

            <div className="relative">
              <Lock
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="رمز عبور خود را وارد کنید"
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-11 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                aria-label={
                  showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                }
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
            >
              رمز عبور را فراموش کرده‌اید؟
            </Link>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            ورود به حساب
          </button>
        </form>

        <div className="mt-8 border-t border-gray-100 pt-6 text-center">
          <p className="text-sm text-gray-500">
            هنوز حساب کاربری ندارید؟
            <Link
              href="/register"
              className="mr-2 font-bold text-blue-600 transition hover:text-blue-700"
            >
              ثبت‌نام کنید
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;

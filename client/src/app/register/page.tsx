"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BookOpen, User, Mail, Lock, Eye, EyeOff, Check } from "lucide-react";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess(false);

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "")
      .trim()
      .toLowerCase();
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirmPassword") || "");

    if (password !== confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    const existingUser = localStorage.getItem("article-website-account");

    if (existingUser) {
      const user = JSON.parse(existingUser);

      if (user.email === email) {
        setError("این ایمیل قبلاً ثبت‌نام کرده است.");
        return;
      }
    }

    const newUser = { name, email, password };

    localStorage.setItem("article-website-account", JSON.stringify(newUser));
    localStorage.setItem("article-website-user", JSON.stringify(newUser));

    window.dispatchEvent(new Event("auth-change"));

    setSuccess(true);
    event.currentTarget.reset();
  };

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-xl sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <BookOpen size={32} />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-gray-900">
            ایجاد حساب کاربری
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            برای شروع یادگیری، حساب کاربری خود را بسازید.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              نام و نام خانوادگی
            </label>

            <div className="relative">
              <User
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                id="name"
                name="name"
                type="text"
                placeholder="نام کامل خود را وارد کنید"
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-11 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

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
                placeholder="حداقل ۸ کاراکتر"
                minLength={8}
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-11 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                aria-label={
                  showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                }
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              تکرار رمز عبور
            </label>

            <div className="relative">
              <Lock
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="رمز عبور را دوباره وارد کنید"
                minLength={8}
                required
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-4 pr-11 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                aria-label={
                  showConfirmPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                }
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 text-sm leading-7 text-gray-600">
            <input
              name="terms"
              type="checkbox"
              required
              className="mt-2 h-4 w-4 accent-blue-600"
            />
            <span>
              با{" "}
              <Link
                href="/terms"
                className="font-semibold text-blue-600 hover:underline"
              >
                قوانین و مقررات
              </Link>{" "}
              وب‌سایت موافقم.
            </span>
          </label>

          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-600">
              {error}
            </p>
          )}

          {success && (
            <div className="rounded-xl bg-green-50 p-3 text-center text-sm text-green-700">
              حساب آزمایشی شما با موفقیت ایجاد شد.
              <Link href="/login" className="mr-2 font-bold underline">
                ورود به حساب
              </Link>
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <Check size={18} />
            ایجاد حساب کاربری
          </button>
        </form>

        <div className="mt-8 border-t border-gray-100 pt-6 text-center">
          <p className="text-sm text-gray-500">
            قبلاً ثبت‌نام کرده‌اید؟
            <Link
              href="/login"
              className="mr-2 font-bold text-blue-600 transition hover:text-blue-700"
            >
              وارد شوید
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default RegisterPage;

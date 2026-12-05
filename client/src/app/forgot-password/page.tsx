"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Send } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Password recovery will be connected to the backend later.
    console.log("Password recovery requested:", email);
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
        <Link
          href="/login"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-blue-600"
        >
          <ArrowRight size={18} />
          بازگشت به صفحه ورود
        </Link>

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <Mail size={28} />
        </div>

        <h1 className="mb-3 text-2xl font-bold text-gray-900">
          فراموشی رمز عبور
        </h1>

        <p className="mb-8 text-sm leading-7 text-gray-500">
          آدرس ایمیل خود را وارد کنید. پس از اتصال بک‌اند، لینک بازیابی رمز عبور
          برای شما ارسال خواهد شد.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              آدرس ایمیل
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-left outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              dir="ltr"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Send size={18} />
            ارسال لینک بازیابی
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          رمز عبورت رو به خاطر آوردی؟{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            ورود به حساب
          </Link>
        </p>
      </div>
    </section>
  );
}

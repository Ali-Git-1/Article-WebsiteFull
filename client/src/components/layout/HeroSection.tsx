"use client";
import Link from "next/link";
import { ArrowLeft, BookOpen, Sparkles } from "lucide-react";

const HeroSection = () => {
  const scrollToCategories = () => {
    document.getElementById("categories")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:py-32">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
            <Sparkles size={16} />
            دنیایی از دانش و یادگیری
          </div>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
            ایده‌های جدید را
            <span className="block text-blue-400">کشف کنید!</span>
          </h1>

          <p className="mb-8 max-w-lg text-base leading-8 text-slate-300 md:text-lg">
            جدیدترین مقالات آموزشی، تکنولوژی و برنامه‌نویسی را بخوانید و دانش
            خود را گسترش دهید.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/articles"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold transition hover:bg-blue-500"
            >
              مشاهده مقالات
              <ArrowLeft size={18} />
            </Link>

            <button
              type="button"
              onClick={scrollToCategories}
              className="rounded-xl border border-slate-600 px-6 py-3.5 font-semibold transition hover:bg-white/10"
            >
              دسته‌بندی‌ها
            </button>
          </div>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          <div className="absolute inset-8 rounded-full border border-blue-400/20" />
          <div className="absolute inset-16 rounded-full border border-blue-400/30" />

          <div className="flex h-48 w-48 items-center justify-center rounded-[40px] bg-gradient-to-br from-blue-500 to-indigo-700 shadow-2xl shadow-blue-500/30">
            <BookOpen size={90} strokeWidth={1.2} />
          </div>

          <div className="absolute right-0 top-12 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
            <Sparkles className="text-blue-300" size={25} />
          </div>

          <div className="absolute bottom-12 left-0 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
            <BookOpen className="text-blue-300" size={25} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

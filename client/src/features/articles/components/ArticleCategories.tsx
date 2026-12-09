import Link from "next/link";
import {
  ArrowLeft,
  Monitor,
  Server,
  Database,
  Code2,
  Palette,
  ShieldCheck,
  Wrench,
  Globe,
} from "lucide-react";

const categories = [
  {
    name: "فرانت‌اند",
    slug: "frontend",
    description: "طراحی و توسعه رابط کاربری",
    icon: Monitor,
    color: "bg-sky-50 text-sky-600",
    hover: "group-hover:bg-sky-600",
  },
  {
    name: "بک‌اند",
    slug: "backend",
    description: "توسعه سمت سرور و API",
    icon: Server,
    color: "bg-emerald-50 text-emerald-600",
    hover: "group-hover:bg-emerald-600",
  },
  {
    name: "پایگاه داده",
    slug: "database",
    description: "مدیریت و ذخیره اطلاعات",
    icon: Database,
    color: "bg-purple-50 text-purple-600",
    hover: "group-hover:bg-purple-600",
  },
  {
    name: "برنامه‌نویسی",
    slug: "programming",
    description: "زبان‌ها و مفاهیم برنامه‌نویسی",
    icon: Code2,
    color: "bg-orange-50 text-orange-600",
    hover: "group-hover:bg-orange-600",
  },
  {
    name: "طراحی وب",
    slug: "web-design",
    description: "ظاهر و تجربه کاربری",
    icon: Palette,
    color: "bg-pink-50 text-pink-600",
    hover: "group-hover:bg-pink-600",
  },
  {
    name: "امنیت",
    slug: "security",
    description: "امنیت برنامه‌ها و وب‌سایت‌ها",
    icon: ShieldCheck,
    color: "bg-amber-50 text-amber-600",
    hover: "group-hover:bg-amber-600",
  },
  {
    name: "ابزارهای توسعه",
    slug: "developer-tools",
    description: "ابزارهای کاربردی توسعه‌دهندگان",
    icon: Wrench,
    color: "bg-indigo-50 text-indigo-600",
    hover: "group-hover:bg-indigo-600",
  },
  {
    name: "توسعه وب",
    slug: "web-development",
    description: "آموزش مفاهیم دنیای وب",
    icon: Globe,
    color: "bg-teal-50 text-teal-600",
    hover: "group-hover:bg-teal-600",
  },
];

const ArticleCategories = () => {
  return (
    <section
      id="categories"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20"
    >
      <div className="mb-10">
        <span className="mb-3 block text-sm font-semibold text-blue-600">
          مسیر یادگیری خودت رو پیدا کن
        </span>

        <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
          دسته‌بندی مقالات
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          موضوع مورد علاقه‌ات رو انتخاب کن و یادگیری رو شروع کن.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.name}
              href={`/categories/${category.slug}`}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl"
            >
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition duration-300 ${category.color} ${category.hover} group-hover:text-white`}
              >
                <Icon size={24} />
              </div>

              <h3 className="mb-2 text-lg font-bold text-gray-900">
                {category.name}
              </h3>

              <p className="mb-5 text-sm text-gray-500">
                {category.description}
              </p>

              <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 transition-all group-hover:gap-3">
                مشاهده مقالات
                <ArrowLeft size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default ArticleCategories;

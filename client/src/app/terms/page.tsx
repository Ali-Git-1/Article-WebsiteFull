import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const sections = [
  {
    title: "۱. شرایط استفاده",
    content:
      "استفاده از امکانات این وب‌سایت به معنای پذیرش قوانین و شرایط آن است. کاربران موظف‌اند از امکانات سایت به شکل صحیح و مسئولانه استفاده کنند.",
  },
  {
    title: "۲. مالکیت محتوا",
    content:
      "تمامی مطالب، طراحی‌ها و محتوای منتشرشده در این وب‌سایت متعلق به مجموعه Article Website است و استفاده از آن‌ها بدون ذکر منبع مجاز نیست.",
  },
  {
    title: "۳. حساب کاربری",
    content:
      "کاربران مسئول حفظ اطلاعات حساب کاربری خود هستند و نباید از اطلاعات دیگران برای ورود یا استفاده از خدمات سایت استفاده کنند.",
  },
  {
    title: "۴. حریم خصوصی",
    content:
      "اطلاعات کاربران باید با احترام به حریم خصوصی آن‌ها مدیریت شود. این نسخه از وب‌سایت یک پروژه نمایشی است و اطلاعات واقعی کاربران را پردازش نمی‌کند.",
  },
  {
    title: "۵. تغییر قوانین",
    content:
      "ممکن است محتوای این قوانین در آینده تغییر کند. نسخه جدید قوانین از طریق همین صفحه در دسترس خواهد بود.",
  },
];

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <Link
        href="/register"
        className="mb-10 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-blue-600"
      >
        <ArrowRight size={18} />
        بازگشت به ثبت‌نام
      </Link>

      <div className="mb-10 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
          <ShieldCheck size={30} />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            قوانین و شرایط استفاده
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            آخرین به‌روزرسانی: دسامبر ۲۰۲۶
          </p>
        </div>
      </div>

      <div className="mb-8 rounded-xl border border-blue-100 bg-blue-50 p-5 text-sm leading-8 text-blue-800">
        این وب‌سایت یک پروژه نمونه‌کار برنامه‌نویسی است و بخش‌های آن با هدف
        نمایش امکانات و قابلیت‌های یک سامانه انتشار مقالات طراحی شده‌اند.
      </div>

      <div className="space-y-8">
        {sections.map((section) => (
          <article key={section.title}>
            <h2 className="mb-3 text-lg font-bold text-gray-900">
              {section.title}
            </h2>
            <p className="text-sm leading-8 text-gray-600">{section.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

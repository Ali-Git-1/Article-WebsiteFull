import Link from "next/link";
import { BookOpen } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <BookOpen className="h-7 w-7 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">
                Article<span className="text-blue-600">Website</span>
              </span>
            </Link>

            <p className="text-sm leading-7 text-gray-500">
              فضایی برای مطالعه، یادگیری و به‌اشتراک‌گذاری دانش و تجربیات در
              دنیای فناوری.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-gray-900">دسترسی سریع</h3>

            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  خانه
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-blue-600">
                  مقالات
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-blue-600">
                  دسته‌بندی‌ها
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600">
                  درباره ما
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Article Website. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

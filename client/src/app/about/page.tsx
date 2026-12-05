import { BookOpen, Target, Lightbulb, Users } from "lucide-react";

const AboutPage = () => {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-20">
      <section className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-bold text-blue-600">درباره ما</span>

        <h1 className="mt-4 text-3xl font-extrabold leading-relaxed text-gray-900 md:text-5xl">
          جایی برای یادگیری، رشد و اشتراک دانش
        </h1>

        <p className="mt-6 text-base leading-9 text-gray-500">
          هدف ما فراهم کردن فضایی برای دسترسی به مقالات آموزشی و تخصصی در زمینه
          برنامه‌نویسی، فناوری و دنیای دیجیتال است؛ جایی که یادگیری ساده‌تر و
          مسیر پیشرفت روشن‌تر باشد.
        </p>
      </section>

      <section className="mt-20 grid gap-7 md:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Target size={28} />
          </div>

          <h2 className="mt-6 text-xl font-bold text-gray-900">مأموریت ما</h2>

          <p className="mt-4 text-sm leading-8 text-gray-500">
            ارائه محتوای مفید و کاربردی برای کمک به یادگیری و پیشرفت در دنیای
            فناوری.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
            <Lightbulb size={28} />
          </div>

          <h2 className="mt-6 text-xl font-bold text-gray-900">چشم‌انداز ما</h2>

          <p className="mt-4 text-sm leading-8 text-gray-500">
            تبدیل شدن به مرجعی قابل اعتماد برای علاقه‌مندان به برنامه‌نویسی و
            تکنولوژی.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 p-8 text-center transition hover:-translate-y-1 hover:shadow-lg">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <Users size={28} />
          </div>

          <h2 className="mt-6 text-xl font-bold text-gray-900">
            جامعه یادگیری
          </h2>

          <p className="mt-4 text-sm leading-8 text-gray-500">
            ایجاد فضایی برای تبادل تجربه، اشتراک دانش و رشد علاقه‌مندان به
            فناوری.
          </p>
        </div>
      </section>

      <section className="mt-20 rounded-3xl bg-slate-900 px-8 py-14 text-center text-white md:px-16">
        <BookOpen size={42} className="mx-auto text-blue-400" />

        <h2 className="mt-6 text-2xl font-extrabold md:text-3xl">
          یادگیری هیچ‌وقت متوقف نمی‌شود
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300">
          چه در ابتدای مسیر برنامه‌نویسی باشید و چه یک توسعه‌دهنده باتجربه،
          همیشه چیز تازه‌ای برای یاد گرفتن وجود دارد.
        </p>
      </section>
    </main>
  );
};

export default AboutPage;

import Link from 'next/link';
import { site } from '../../lib/site';

export const metadata = {
  title: 'العمل معنا',
  description: 'فرص العمل والتدريب في مكتب الفواز للمحاماة: محامٍ متدرب، وباحث قانوني بدوام جزئي.',
};

const roles = [
  {
    t: 'محامٍ متدرب',
    d: 'دوام كامل — الرياض',
    body:
      'تبدأ من قراءة الملفات وترتيب السجلات، ثم تنتقل إلى صياغة أجزاء من المذكرات تحت مراجعة مباشرة. لا نطلب خبرة سابقة، لكن نطلب دقة في المواعيد وقدرة على الكتابة بلغة واضحة.',
  },
  {
    t: 'باحث قانوني — بدوام جزئي',
    d: 'مرن — الرياض',
    body:
      'مهمتك البحث في الأنظمة واللوائح والسوابق ذات الصلة بملف قائم، وتلخيص النتيجة في صفحة واحدة قابلة للاستخدام. مناسبة لمن هم في مرحلة الدراسات العليا أو لديهم وقت منتظم أسبوعيًا.',
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="frame py-12 md:py-16">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / العمل معنا
          </p>
          <h1 className="d1 mt-6 max-w-3xl">العمل <span className="text-accent">معنا</span>.</h1>
          <p className="lead mt-6 max-w-2xl">
            المكتب صغير عن قصد، والتوسّع فيه يكون بالانتقاء لا بالعدد. نبحث عن من يقرأ الملف كاملًا
            قبل أن يكتب سطرًا.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {roles.map((r) => (
              <article key={r.t} className="card mb-5 p-6" data-reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="text-[19px] font-bold">{r.t}</h2>
                  <span className="mono text-ink/60">{r.d}</span>
                </div>
                <p className="mt-3 text-[14px] leading-[2] text-ink/80">{r.body}</p>
              </article>
            ))}
            <p className="text-[13.5px] leading-[1.95] text-ink/70">
              لا توجد شواغر معلنة الآن غير هذه. إن لم يناسبك ما هو مكتوب، أرسل سيرتك على البريد
              وسنقرأها عند أول شاغر.
            </p>
          </div>
          <aside className="lg:col-span-5">
            <div className="card p-6">
              <p className="mono text-accent">HOW TO APPLY / التقديم</p>
              <p className="mt-3 text-[14px] leading-[2] text-ink/80">
                أرسل سيرة موجزة، وسطرين عن أقرب ملف تعاملت معه، على البريد أدناه. لا نطلب أوراقًا
                إضافية في المرحلة الأولى.
              </p>
              <p className="mt-4">
                <a href={`mailto:${site.email}?subject=${encodeURIComponent('تقديم — العمل معنا')}`} className="mono ulink text-accent" dir="ltr">
                  {site.email}
                </a>
              </p>
              <Link href="/contact" className="btn btn-solid mt-6 w-full">تواصل معنا</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

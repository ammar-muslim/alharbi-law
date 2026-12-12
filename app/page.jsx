import Link from 'next/link';
import { BASE, site } from '../lib/site';
import { lawyer, services, process, faqs, articles } from '../lib/data';

export default function Home() {
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="kicker mb-5">مكتب فردي · الرياض</p>
            <h1 className="h1 mb-5">
              نزاع واحد،<br />يُدار بيد واحدة.
            </h1>
            <p className="p max-w-lg">
              أعمل مع المقاولين والمالكين والاستشاريين في نزاعات المشاريع: تحكيم، مطالبات تأخير،
              وعقود تُراجع قبل أن تُوقَّع. ملفات محدودة في الوقت نفسه.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.whatsapp} className="btn-wa">تواصل على واتساب</a>
              <Link href="/services" className="btn-line">الخدمات</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-forest/12 pt-6">
              {lawyer.stats.map((s) => (
                <div key={s.v}>
                  <span className="num font-display text-xl text-copper">{s.k}</span>
                  <span className="ms-2 text-[12px] text-sage">{s.v}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative">
              <img src={`${BASE}/images/hero.jpg`} alt="مدخل المكتب" className="aspect-[4/3] w-full rounded-xs object-cover" />
              <div className="absolute bottom-4 start-4 rounded-xs bg-sand/95 px-4 py-3">
                <p className="font-display text-[13px]">{lawyer.name}</p>
                <p className="text-[10.5px] tracking-[0.14em] text-sage">{lawyer.role} · {lawyer.degree}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-14">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { t: 'المقاول', d: 'مطالبات مستحقات، أوامر تغيير، وتأخير في التسليم.' },
            { t: 'المالك', d: 'غرامات تأخير، عيوب تنفيذ، وحماية الجدول الزمني.' },
            { t: 'الاستشاري', d: 'مسؤولية مهنية، نطاق خدمات، وخلاف مع المقاول.' },
          ].map((x) => (
            <div key={x.t} className="border-t-2 border-copper/70 pt-4">
              <h2 className="mb-1.5 font-display text-[16px]">{x.t}</h2>
              <p className="small">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-forest/12 bg-white/40">
        <div className="wrap py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="kicker mb-3">الخدمات</p>
              <h2 className="h2">أربع خدمات، بلا قائمة طويلة.</h2>
            </div>
            <Link href="/services" className="text-[12.5px] text-copper hover:underline">كل الخدمات ←</Link>
          </div>
          <div className="divide-y divide-forest/12 border-y border-forest/12">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group flex items-start gap-5 py-6">
                <span className="num mt-1 text-[11px] text-copper">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex-1">
                  <h3 className="font-display text-[17px] group-hover:text-copper">{s.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-[13px] leading-[1.95] text-forest/70">{s.excerpt}</p>
                </div>
                <span className="mt-1 text-copper opacity-0 transition group-hover:opacity-100" aria-hidden>←</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <p className="kicker mb-3">كيف نعمل</p>
        <h2 className="h2 mb-10 max-w-xl">أربع خطوات، معلنة من البداية.</h2>
        <div className="grid gap-px bg-forest/12 md:grid-cols-4">
          {process.map((s) => (
            <div key={s.n} className="bg-sand p-6">
              <span className="num font-display text-2xl text-copper/80">{s.n}</span>
              <h3 className="mt-3 mb-2 font-display text-[15px] leading-snug">{s.t}</h3>
              <p className="text-[12.5px] leading-[1.95] text-forest/70">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-forest/12 bg-white/40">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker mb-3">أسئلة</p>
            <h2 className="h2 mb-4">قبل أن تبدأ.</h2>
            <p className="small">أكثر ما يُسأل في أول مكالمة. لو سؤالك غير موجود، اكتبه على واتساب.</p>
            <Link href="/faq" className="mt-5 inline-block text-[12.5px] text-copper hover:underline">كل الأسئلة ←</Link>
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-forest/12 border-y border-forest/12">
              {faqs.slice(0, 4).map((f) => (
                <div key={f.q} className="py-5">
                  <p className="font-display text-[15px] leading-[1.7]">{f.q}</p>
                  <p className="mt-2 text-[13px] leading-[2] text-forest/70">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="h2">مقالات</h2>
          <Link href="/insights" className="text-[12.5px] text-copper hover:underline">كل المقالات ←</Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {articles.map((x) => (
            <Link key={x.slug} href={`/insights/${x.slug}`} className="group border-t border-forest/20 pt-4">
              <p className="mb-2 text-[11px] text-sage">{x.date} · {x.minutes} دقائق</p>
              <h3 className="font-display text-[16px] leading-[1.7] group-hover:text-copper">{x.title}</h3>
              <p className="mt-2 text-[12.5px] leading-[1.95] text-forest/70">{x.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap pb-6">
        <div className="rounded-xs bg-forest px-7 py-10 text-sand sm:px-10">
          <h2 className="h2 mb-3 text-sand">اكتب المسألة في سطرين.</h2>
          <p className="mb-7 max-w-xl text-[13.5px] leading-[2] text-sand/70">
            أرد خلال ٢٤ ساعة عمل، وأقول لك بصراحة إن كان تخصصي مناسبًا لمسألتك أو تحتاج غيري.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={site.whatsapp} className="btn-wa">واتساب</a>
            <Link href="/contact" className="btn border border-sand/30 text-sand hover:bg-sand hover:text-forest">نموذج التواصل</Link>
          </div>
        </div>
      </section>
    </>
  );
}

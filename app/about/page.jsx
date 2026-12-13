import Link from 'next/link';
import { principal } from '../../lib/team';
import { site, a, lat } from '../../lib/site';
import { images } from '../../lib/images';

export const metadata = {
  title: 'المكتب',
  description:
    'مكتب الفواز للمحاماة: مكتب فردي متخصص في التحكيم ومنازعات الإنشاءات بالرياض. كيف أعمل، وما لا أفعله، والاعتمادات.',
};

const principles = [
  {
    n: '٠١',
    t: 'أقرأ الملف قبل أن أقيّمه',
    d: 'لا أعطي رأيًا في مسألة قبل أن أقرأ العقد والمراسلات. الرأي السريع في ملف إنشائي يكون غالبًا خاطئًا، لأنه يُبنى على وصف العميل لا على المستند.',
  },
  {
    n: '٠٢',
    t: 'التقييم مكتوب',
    d: 'كل ملف يخرج بتقييم مكتوب: المركز، والخيارات، وتكلفة كل خيار ومدته. المكتوب يُقرأ مرتين ويُعاد إليه بعد شهور، والشفهي يُنسى.',
  },
  {
    n: '٠٣',
    t: 'ملفات محدودة',
    d: 'أقبل عددًا محدودًا من الملفات في الوقت نفسه. الملف الذي يُدار على الهامش يظهر ضعفه في أول جلسة، وأنا لا أريد أن أكون في تلك الجلسة بملف على الهامش.',
  },
];

const boundaries = [
  'لا أتفق على نسبة من نتيجة المطالبة أو الحكم.',
  'لا أذكر أرقام قضايا أو نسب نجاح في أي عرض أو موقع.',
  'لا أعد بنتيجة، ولا أبيع احتمالًا كأنه التزام.',
  'لا أقبل ملفًا بلا مستندات قابلة للقراءة، ولو كان الحق واضحًا.',
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-10 md:py-16">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / المكتب
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2">
                <span aria-hidden className="h-2 w-2 bg-accent" />
                <p className="mono text-ink/65">THE OFFICE / المكتب</p>
              </div>
              <h1 className="d1 mt-5 max-w-4xl">
                مكتب فردي، <span className="text-accent">لا شركة</span>
                <br />
                بأربعين&nbsp;محاميًا.
              </h1>
              <p className="lead mt-6 max-w-2xl">
                من يقرأ ملفك هو من يكتب المذكرة ومن يجلس في الجلسة. لا يوجد وسيط بينك وبين من يعمل،
                ولا يوجد ملف يُسلَّم لشخص لم يقرأ العقد.
              </p>
            </div>
            <aside className="lg:col-span-4 lg:pt-2">
              <p className="mono border-t-2 border-ink pt-3 text-ink/58">باختصار / IN SHORT</p>
              <dl className="mt-2">
                {[
                  ['التأسيس', '٢٠١٤ — مكتب فردي'],
                  ['الموقع', 'الرياض، حي الصحافة'],
                  ['اللغات', 'العربية والإنجليزية'],
                  ['التخصص', 'تحكيم ومنازعات إنشاءات'],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b border-ink/20 py-3">
                    <dt className="mono text-ink/58">{k}</dt>
                    <dd className="text-[13.5px] text-ink/80">{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="prose max-w-2xl">
              {principal.bio.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <div className="mt-8 border-t-2 border-ink pt-6">
              <p className="mono mb-4 text-ink/58">كيف أعمل</p>
              <div className="grid gap-0">
                {principles.map((x) => (
                  <div key={x.n} className="grid grid-cols-12 gap-4 border-b border-ink/20 py-5">
                    <span className="giant col-span-2 !text-[clamp(1.2rem,1.8vw,1.6rem)] sm:col-span-1">{lat(x.n)}</span>
                    <div className="col-span-10 sm:col-span-11">
                      <h2 className="text-[16px] font-semibold leading-snug">{x.t}</h2>
                      <p className="mt-2 max-w-xl text-[13.5px] leading-[1.95] text-ink/70">{x.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border-2 border-ink p-6">
              <p className="mono text-accent">PROFILE / بطاقة</p>
              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="mono text-ink/58">الاسم</dt>
                  <dd className="mt-1 font-display text-[19px] font-extrabold">{principal.name}</dd>
                </div>
                <div>
                  <dt className="mono text-ink/58">درجة الترافع</dt>
                  <dd className="mt-1 text-[13.5px]">{principal.degree}</dd>
                </div>
                <div>
                  <dt className="mono text-ink/58">سنوات العمل</dt>
                  <dd className="mt-1 text-[13.5px]">{principal.years} في منازعات المشاريع</dd>
                </div>
                <div>
                  <dt className="mono text-ink/58">اللغات</dt>
                  <dd className="mt-1 text-[13.5px]">{principal.languages.map((l) => l.t).join('، ')}</dd>
                </div>
                <div>
                  <dt className="mono text-ink/58">المقر</dt>
                  <dd className="mt-1 text-[13.5px] leading-[1.8]">{site.address}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6">
              <p className="mono mb-3 text-ink/58">خبرة سابقة</p>
              <ul className="border-t-2 border-ink">
                {principal.prior.map((x) => (
                  <li key={x} className="border-b border-ink/20 py-3 text-[13px] leading-[1.85] text-ink/80">
                    {x}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="mono mb-3 text-ink/58">التعليم</p>
              <ul className="border-t-2 border-ink">
                {principal.education.map((e) => (
                  <li key={e.t} className="border-b border-ink/20 py-3">
                    <p className="text-[13.5px] font-semibold">{e.t}</p>
                    <p className="mono mt-1 text-ink/62">{e.d}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="mono mb-3 text-ink/58">العضويات</p>
              <ul className="border-t-2 border-ink">
                {principal.memberships.map((m) => (
                  <li key={m.t} className="border-b border-ink/20 py-3">
                    <p className="text-[13.5px] font-semibold">{m.t}</p>
                    <p className="mt-1 text-[12.5px] text-ink/65">{m.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y-2 border-ink">
        <div className="frame py-0">
          <figure className="grid gap-0 md:grid-cols-12">
            <div className="md:col-span-6">
              <img
                src={a(images.about.file)}
                alt={images.about.alt}
                width={images.about.w}
                height={images.about.h}
                className="aspect-[4/5] w-full object-cover md:aspect-[3/4]"
                loading="lazy"
              />
            </div>
            <figcaption className="flex flex-col justify-between gap-6 py-6 md:col-span-6 md:ps-10 md:py-12">
              <p className="mono text-ink/58">{images.about.caption}</p>
              <p className="text-[14px] leading-[1.95] text-ink/75">
                الملف الإنشائي يُقرأ مثل المبنى: طبقة فوق طبقة. العقد، ثم المراسلات، ثم السجلات، ثم
                الجدول الزمني. من يبدأ من الطبقة الأخيرة يبني حجة بلا أساس.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="frame grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mono text-accent">BOUNDARIES / حدود</p>
            <h2 className="d2 mt-4">ما لا أفعله، مكتوبًا صراحة.</h2>
            <p className="mt-4 max-w-md text-[14px] leading-[1.95] text-ink/70">
              الحدود جزء من العمل، لأنها تمنع توقعات لا يمكن الوفاء بها لاحقًا.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="border-t-2 border-ink">
              {boundaries.map((b) => (
                <li key={b} className="flex items-baseline gap-4 border-b border-ink/20 py-4">
                  <span aria-hidden className="mono text-accent">✕</span>
                  <span className="text-[14px] leading-[1.9] text-ink/85">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/team" className="btn">الفريق</Link>
              <Link href="/contact" className="btn btn-solid">اكتب المسألة</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

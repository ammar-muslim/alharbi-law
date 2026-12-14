import Link from 'next/link';
import SectionHead from '../components/SectionHead';
import RoleSwitch from '../components/RoleSwitch';
import RoleServices from '../components/RoleServices';
import RoleFaq from '../components/RoleFaq';
import { site, a, lat } from '../lib/site';
import { roles } from '../lib/roles';
import { process, principal } from '../lib/team';
import { articles } from '../lib/articles';
import { images } from '../lib/images';
import { cases, stats, testimonials } from '../lib/cases';
import Count from '../components/Count';

const accred = [
  'محكّم في منازعات الإنشاءات',
  'تحكيم مؤسسي وتحكيم مخصص',
  'تحليل تأخير بمنهج المسار الحرج',
  'مراجعة عقود EPC متعددة الملاحق',
  'تمثيل أمام لجان وهيئات التحكيم',
  'صياغة عقود المقاولات والتوريد',
  'تقارير كميات ومخزن محتجز',
];

const ticker = ['تحكيم إنشائي', 'مطالبات تأخير', 'تمديد مدة', 'عقود مقاولات', 'غرامات تأخير', 'تحليل مسار حرج'];

export default function Home() {
  return (
    <>
      {/* ---------- cinematic hero ---------- */}
      <section className="fawaz-home-hero">
        <div className="fawaz-hero-backdrop" aria-hidden="true">
          <img src={a(images.hero.file)} alt="" fetchPriority="high" />
          <span className="fawaz-hero-shade" />
          <span className="fawaz-hero-grid" />
          <span className="fawaz-hero-orbit fawaz-hero-orbit--one" />
          <span className="fawaz-hero-orbit fawaz-hero-orbit--two" />
        </div>
        <div className="frame fawaz-hero-content">
          <div className="fawaz-hero-topline">
            <span className="fawaz-hero-kicker"><i /> مكتب متخصص في التحكيم ومنازعات الإنشاءات</span>
            <span className="fawaz-hero-location" dir="ltr">RIYADH · EST. 2014</span>
          </div>

          <div className="fawaz-hero-main">
            <div className="fawaz-hero-copy">
              <p className="fawaz-hero-eyebrow" data-reveal>CONSTRUCTION DISPUTES / ARBITRATION</p>
              <h1 className="fawaz-hero-title" data-reveal>
                الوقائع أولًا.
                <br />
                <span>والحُجّة في <em>التفاصيل.</em></span>
              </h1>
              <p className="fawaz-hero-lead" data-reveal style={{ '--d': '120ms' }}>
                نعمل مع المقاولين والمالكين والاستشاريين على نزاعات المشاريع، من قراءة العقد وسجلّ التنفيذ إلى بناء المطالبة وإدارة التحكيم.
              </p>
              <div className="fawaz-hero-actions" data-reveal style={{ '--d': '200ms' }}>
                <a href={site.whatsapp} className="fawaz-action-primary" target="_blank" rel="noopener noreferrer">
                  <span>ابدأ محادثة</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </a>
                <Link href="/services" className="fawaz-action-secondary">
                  استكشف مجالات العمل
                  <span aria-hidden="true">←</span>
                </Link>
              </div>
              <div className="fawaz-hero-facts" data-reveal style={{ '--d': '280ms' }}>
                <div><span>01</span><b>تحكيم إنشائي</b></div>
                <div><span>02</span><b>مطالبات التأخير</b></div>
                <div><span>03</span><b>عقود المقاولات</b></div>
              </div>
            </div>

            <aside className="fawaz-hero-note" data-reveal style={{ '--d': '320ms' }}>
              <div className="fawaz-hero-note-head">
                <span>منهج العمل</span>
                <span dir="ltr">01 — 04</span>
              </div>
              <div className="fawaz-hero-note-mark" aria-hidden="true">ف</div>
              <p className="fawaz-hero-note-title">كل مستند له موضع. وكل مطالبة لها سند.</p>
              <p className="fawaz-hero-note-copy">نرتّب الوقائع زمنيًا، ونربط كل ادعاء بما يؤيده من عقد أو مراسلة أو سجل مشروع.</p>
              <div className="fawaz-hero-note-foot">
                <span>ملف واضح</span><i /><span>خطوة محسوبة</span>
              </div>
            </aside>
          </div>

          <div className="fawaz-hero-bottom">
            <span className="fawaz-hero-scroll"><i /> SCROLL TO EXPLORE</span>
            <span className="fawaz-hero-bottom-caption">الرياض — المملكة العربية السعودية</span>
          </div>
        </div>
      </section>

      {/* ---------- ticker ---------- */}
      <div className="relative z-10 border-b border-ink/10 bg-ink py-3 text-paper">
        <div className="frame flex flex-wrap items-center gap-x-5 gap-y-1.5">
          {ticker.map((t, i) => (
            <span key={t} className="flex items-center gap-5">
              {i > 0 ? <span className="text-paper/30">•</span> : null}
              <span className="text-[12.5px] text-paper/80">{t}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ---------- role switcher ---------- */}
      <section className="py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠١"
            label="YOUR POSITION / حالتك"
            title="اختر حالتك، وسيتغيّر ما تقرأه."
            note="الموقع لا يعرض المكتب بطريقة واحدة. اختر موقعك في المشروع، وسيعيد ترتيب الخدمات ويكتب لك ما يخصّك فعلًا — لا وصفًا عامًا لكل الزوار."
          />
          <div className="mt-10 md:mt-12" data-reveal>
            <RoleSwitch />
          </div>
        </div>
      </section>

      {/* ---------- services ---------- */}
      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠٢"
            label="PRACTICE / الخدمات"
            title="أربع خدمات، بلا قائمة طويلة."
            note="لا أقدّم كل شيء. هذه هي المسائل التي أعمل عليها، وكل واحدة لها صفحة تشرح ما نفعله وكيف نبدأ والأسئلة التي تسبقها."
            href="/services"
            hrefLabel="كل الخدمات"
          />
          <div className="mt-10 md:mt-12" data-reveal>
            <RoleServices />
          </div>
        </div>
      </section>

      {/* ---------- process ---------- */}
      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠٣"
            label="PROCESS / المسار"
            title="أربع خطوات، معلنة من البداية."
            note="لا يوجد ملف يبدأ بلا مسار مكتوب. تعرف قبل أن تدفع أتعابًا: ما الذي سيحدث، ومتى، وما الذي سيصلك في كل مرحلة."
          />
          <div className="mt-10 grid border-t-2 border-ink md:mt-12 md:grid-cols-4">
            {process.map((s, i) => (
              <div
                key={s.n}
                className={`border-b border-ink/20 py-7 md:border-b-0 md:py-8 md:pe-6 ${
                  i > 0 ? 'md:border-s md:border-ink/20 md:ps-6' : ''
                }`}
                data-reveal
                style={{ '--d': `${i * 70}ms` }}
              >
                <div className="flex items-baseline justify-between">
                  <span className="giant !text-[clamp(1.8rem,3.2vw,2.8rem)]">{lat(s.n)}</span>
                  <span className="mono text-ink/58">{s.meta}</span>
                </div>
                <h3 className="mt-6 font-display text-[17px] font-bold leading-snug">{s.t}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.95] text-ink/70">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- profile ---------- */}
      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4" data-reveal>
              <figure className="border-2 border-ink">
                <img
                  src={a(images.profile.file)}
                  alt={images.profile.alt}
                  width={images.profile.w}
                  height={images.profile.h}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="border-t-2 border-ink px-3 py-2">
                  <span className="mono text-ink/60">{images.profile.caption}</span>
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-8">
              <p className="mono text-accent">THE LAWYER / المحامي</p>
              <h2 className="d2 mt-3">{principal.name}</h2>
              <p className="mt-1 text-[13.5px] text-ink/65">{principal.degree} — محكّم في منازعات الإنشاءات</p>
              <p className="lead mt-6 max-w-2xl">
                أعمل على منازعات المشاريع منذ أكثر من عشر سنوات. أبدأ دائمًا بالسجلات: المراسلات، محاضر
                الاجتماعات، أوامر التغيير، سجل الموقع. النزاع الإنشائي لا يُكسب بالخطابة، بل بترتيب ما حدث.
              </p>

              <div className="mt-8 grid gap-8 border-t-2 border-ink pt-6 sm:grid-cols-3">
                <div>
                  <p className="mono mb-3 text-ink/58">التعليم</p>
                  <ul className="space-y-2.5">
                    {principal.education.map((e) => (
                      <li key={e.t} className="text-[13px] leading-[1.7]">
                        <span className="block font-semibold">{e.t}</span>
                        <span className="block text-ink/65">{e.d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mono mb-3 text-ink/58">اللغات</p>
                  <ul className="space-y-2.5">
                    {principal.languages.map((l) => (
                      <li key={l.t} className="text-[13px] leading-[1.7]">
                        <span className="block font-semibold">{l.t}</span>
                        <span className="block text-ink/65">{l.d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mono mb-3 text-ink/58">العضويات</p>
                  <ul className="space-y-2.5">
                    {principal.memberships.map((m) => (
                      <li key={m.t} className="text-[13px] leading-[1.7]">
                        <span className="block font-semibold">{m.t}</span>
                        <span className="block text-ink/65">{m.d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="btn">السيرة كاملة</Link>
                <Link href="/team" className="btn">الفريق والمتعاونون</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- cases ---------- */}
      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠٤"
            label="CASES / ملفات"
            title="نماذج من طبيعة الملفات."
            href="/cases"
            hrefLabel="كل الملفات"
            note="أمثلة توضيحية لطبيعة النزاعات التي تتطلب قراءة تعاقدية وفنية مترابطة."
          />
          <dl className="mt-8 grid grid-cols-2 border-t-2 border-ink md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.v} className="border-b border-ink/20 py-5 pe-4">
                <dt className="giant !text-[clamp(1.6rem,2.6vw,2.3rem)]">
                  <Count value={s.n} from={s.from ?? 0} />
                </dt>
                <dd className="mt-1.5 text-[12.5px] leading-[1.7] text-ink/70">{s.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid gap-0 border-t-2 border-ink md:grid-cols-3">
            {cases.map((c, i) => (
              <Link
                key={c.slug}
                href="/cases"
                className={`group flex flex-col justify-between border-b border-ink/20 py-6 no-underline transition-none hover:bg-ink hover:text-paper md:border-b-0 md:py-8 ${
                  i > 0 ? 'md:border-s md:border-ink/20 md:ps-6' : 'md:pe-6'
                }`}
                data-reveal
                style={{ '--d': `${i * 70}ms` }}
              >
                <div>
                  <p className="mono text-accent">{String(i + 1).padStart(2, '0')} / {c.sector}</p>
                  <h3 className="mt-4 font-display text-[18px] font-bold leading-[1.5]">{c.title}</h3>
                  <p className="mt-3 text-[13px] leading-[1.9] text-ink/70 group-hover:text-paper/70">
                    {c.meta[3][1]}
                  </p>
                </div>
                <p className="mono mt-5 text-ink/60 group-hover:text-paper/60">{c.meta[1][1]}</p>
              </Link>
            ))}
          </div>
          <div className="fawaz-deliverables" data-reveal>
            <article className="fawaz-deliverable">
              <span className="fawaz-deliverable-index">A / DOCUMENT</span>
              <h3>تقييم مكتوب للموقف</h3>
              <p>ملخص للوقائع، والنقاط التي تحتاج إلى إثبات، والخيارات المتاحة قبل اختيار مسار الإجراء.</p>
            </article>
            <article className="fawaz-deliverable">
              <span className="fawaz-deliverable-index">B / RECORD</span>
              <h3>سجل أدلة مرتب</h3>
              <p>تسلسل زمني يربط المراسلات ومحاضر الاجتماعات وأوامر التغيير بأثرها على المشروع.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- accreditations marquee ---------- */}
      <div className="border-y border-ink/10 bg-white py-4">
        <div className="marquee-mask">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div
                key={k}
                className="flex shrink-0 items-center gap-x-9 pe-9"
                aria-hidden={k === 1 ? 'true' : undefined}
              >
                {accred.map((t) => (
                  <span key={t} className="flex items-center gap-9 whitespace-nowrap text-[13px] text-ink/70">
                    <span>{t}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- faq ---------- */}
      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHead
              num="٠٥"
              label="QUESTIONS / أسئلة"
              title="قبل أن تبدأ."
              note="أكثر ما يُسأل في أول مكالمة، مكتوبًا بإجابات كاملة لا بأسطر قصيرة."
              compact
            />
            <Link href="/faq" className="btn mt-7">كل الأسئلة العشرة</Link>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <RoleFaq limit={4} />
          </div>
        </div>
      </section>

      {/* ---------- articles ---------- */}
      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠٦"
            label="NOTES / مقالات"
            title="ما أكتبه بعد الملفات."
            href="/insights"
            hrefLabel="كل المقالات"
          />
          <div className="mt-10 grid gap-0 border-t-2 border-ink md:mt-12 md:grid-cols-3">
            {articles.map((x, i) => (
              <Link
                key={x.slug}
                href={`/insights/${x.slug}`}
                className={`group flex flex-col justify-between border-b border-ink/20 py-6 no-underline transition-none hover:bg-ink hover:text-paper md:border-b-0 md:py-8 md:pe-6 ${
                  i > 0 ? 'md:border-s md:border-ink/20 md:ps-6' : ''
                }`}
                data-reveal
                style={{ '--d': `${i * 70}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono text-accent">{String(i + 1).padStart(2, '0')} / {x.topic}</span>
                    <span className="mono text-ink/58 group-hover:text-paper/64">{x.minutes} دقائق</span>
                  </div>
                  <h3 className="mt-4 font-display text-[19px] font-bold leading-[1.5]">{x.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-[1.95] text-ink/65 group-hover:text-paper/70">{x.excerpt}</p>
                </div>
                <p className="mono mt-6 text-ink/60 group-hover:text-paper/60">{x.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- cta ---------- */}
      <section className="fawaz-final-cta">
        <div className="frame fawaz-final-cta-inner">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="fawaz-final-cta-kicker">START / ابدأ</p>
              <h2 className="d2 mt-4 max-w-xl">ابدأ من الوقائع، لا من التخمين.</h2>
              <p className="fawaz-final-cta-copy mt-4 max-w-xl text-[15px] leading-[2]">
                أقول لك بصراحة إن كان تخصصي مناسبًا لمسألتك أو تحتاج غيري.
                المكالمة الأولى بلا مقابل، ولا تحتاج ترتيب أي مستند قبلها.
              </p>
            </div>
            <div className="lg:col-span-5 lg:pt-12 fawaz-final-cta-side">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="fawaz-cta-contact flex-1">اكتب المسألة</Link>
                <a href={site.whatsapp} className="fawaz-cta-whatsapp flex-1" target="_blank" rel="noopener noreferrer">تواصل عبر واتساب</a>
              </div>
              <dl className="fawaz-final-cta-details mt-8 space-y-3 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="mono text-paper/60">البريد</dt>
                  <dd className="mono text-paper/80" dir="ltr">{site.email}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="mono text-paper/60">العنوان</dt>
                  <dd className="text-[12.5px] text-paper/70">{site.address}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

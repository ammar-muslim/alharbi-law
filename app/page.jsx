import Link from 'next/link';
import SectionHead from '../components/SectionHead';
import RoleSwitch from '../components/RoleSwitch';
import RoleServices from '../components/RoleServices';
import RoleFaq from '../components/RoleFaq';
import ScrollNarrative from '../components/ScrollNarrative';
import { site, a } from '../lib/site';
import { process } from '../lib/team';
import { articles } from '../lib/articles';
import { images } from '../lib/images';
import { cases } from '../lib/cases';

const ticker = [
  'التحكيم في منازعات الإنشاءات',
  'مطالبات التأخير وتمديد المدة',
  'عقود المقاولات',
  'الأعمال الإضافية والمستحقات',
  'الغرامات والشرط الجزائي',
];

export default function Home() {
  return (
    <>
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
            <span className="fawaz-hero-location" dir="ltr">RIYADH · SAUDI ARABIA</span>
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
                نساعدك على فهم موقفك في نزاع المشروع، ومراجعة العقد والمراسلات، وتحديد الخطوة القانونية المناسبة قبل الالتزام بأي إجراء.
              </p>
              <div className="fawaz-hero-actions" data-reveal style={{ '--d': '200ms' }}>
                <Link href="/contact" className="fawaz-action-primary">
                  <span>صف المسألة</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>
                </Link>
                <Link href="/services" className="fawaz-action-secondary">
                  تعرّف إلى مجالات العمل
                  <span aria-hidden="true">←</span>
                </Link>
              </div>
              <div className="fawaz-hero-facts" data-reveal style={{ '--d': '280ms' }}>
                <div><span>01</span><b>افهم موقفك</b></div>
                <div><span>02</span><b>راجع المستندات</b></div>
                <div><span>03</span><b>حدد الخطوة التالية</b></div>
              </div>
            </div>

            <aside className="fawaz-hero-note" data-reveal style={{ '--d': '320ms' }}>
              <figure className="fawaz-hero-human"><img src="https://images.pexels.com/photos/34171662/pexels-photo-34171662.jpeg?auto=compress&cs=tinysrgb&w=900" alt="رجل بزي خليجي تقليدي في مشهد أعمال، صورة تمثيلية وليست عضوًا في المكتب" loading="eager" fetchPriority="high" /><figcaption>مشهد تمثيلي · بيئة الأعمال في المنطقة</figcaption></figure>
              <div className="fawaz-hero-note-head">
                <span>منهج العمل</span>
                <span dir="ltr">01 — 04</span>
              </div>
              <div className="fawaz-hero-note-mark" aria-hidden="true">ف</div>
              <p className="fawaz-hero-note-title">كل ادعاء يحتاج إلى واقعة، وكل واقعة تحتاج إلى مستند.</p>
              <p className="fawaz-hero-note-copy">نرتب الأحداث زمنيًا، ونراجع ما يسندها من عقد أو مراسلة أو سجل مشروع.</p>
              <div className="fawaz-hero-note-foot">
                <span>فهم واضح</span><i /><span>خطوة محسوبة</span>
              </div>
            </aside>
          </div>

          <div className="fawaz-hero-bottom">
            <span className="fawaz-hero-scroll"><i /> SCROLL TO EXPLORE</span>
            <span className="fawaz-hero-bottom-caption">الرياض — المملكة العربية السعودية</span>
          </div>
        </div>
      </section>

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

      <ScrollNarrative />

      <section className="py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠١"
            label="YOUR POSITION / حالتك"
            title="اختر موقعك في المشروع."
            note="تختلف الأسئلة والمستندات بحسب صفتك. اختر حالتك لعرض المسائل الأقرب إلى موقفك والخدمات المرتبطة بها."
          />
          <div className="mt-10 md:mt-12" data-reveal>
            <RoleSwitch />
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠٢"
            label="PRACTICE / الخدمات"
            title="مجالات محددة، وخطوات مفهومة."
            note="تعرّف إلى ما تتضمنه كل خدمة، وما الذي نحتاج إلى مراجعته، والأسئلة التي تسبق بدء العمل."
            href="/services"
            hrefLabel="استكشف الخدمات"
          />
          <div className="mt-10 md:mt-12" data-reveal><RoleServices /></div>
        </div>
      </section>

      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠٣"
            label="PROCESS / كيف نبدأ"
            title="تعرف على الخطوات قبل الالتزام."
            note="لا تبدأ أي خدمة قبل أن تعرف نطاقها ومخرجاتها ومدتها وأتعابها. هذه هي الخطوات من أول رسالة حتى بدء العمل."
          />
          <div className="mt-10 grid border-t-2 border-ink md:mt-12 md:grid-cols-4">
            {process.map((s, i) => (
              <div key={s.n} className={'border-b border-ink/20 py-7 md:border-b-0 md:py-8 md:pe-6 ' + (i > 0 ? 'md:border-s md:border-ink/20 md:ps-6' : '')} data-reveal style={{ '--d': (i * 70) + 'ms' }}>
                <div className="flex items-baseline justify-between">
                  <span className="giant !text-[clamp(1.8rem,3.2vw,2.8rem)]">{s.n}</span>
                  <span className="mono text-ink/58">{s.meta}</span>
                </div>
                <h3 className="mt-6 font-display text-[17px] font-bold leading-snug">{s.t}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.95] text-ink/70">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="mono text-accent">BEFORE YOU CONTACT / قبل التواصل</p>
            <h2 className="d2 mt-4 max-w-xl">لا تحتاج إلى تجهيز ملف كامل حتى تبدأ.</h2>
            <p className="mt-5 max-w-xl text-[14px] leading-[2] text-ink/70">
              يكفي وصف أولي صادق. بعد فهم المسألة، نوضح لك ما إذا كانت ضمن نطاق العمل وما المستندات التي قد نحتاج إليها.
            </p>
            <Link href="/contact" className="btn btn-solid mt-6">ابدأ بوصف المسألة</Link>
          </div>
          <div className="lg:col-span-7 border-t-2 border-ink">
            {[
              ['المشروع', 'ما نوع المشروع؟ ومن أطراف العقد؟'],
              ['صفتك', 'هل أنت المقاول أو المالك أو الاستشاري أو طرف آخر؟'],
              ['الحدث', 'ما الذي حدث؟ ومتى بدأ الخلاف أو التأخير؟'],
              ['المستندات', 'هل يتوفر العقد أو المراسلات أو الإشعارات أو البرنامج الزمني؟'],
            ].map(([t, d], i) => (
              <div key={t} className="grid grid-cols-12 gap-4 border-b border-ink/20 py-5" data-reveal>
                <span className="mono col-span-2 text-accent">{'٠' + (i + 1)}</span>
                <div className="col-span-10">
                  <h3 className="text-[15px] font-semibold">{t}</h3>
                  <p className="mt-1 text-[13.5px] leading-[1.9] text-ink/70">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠٤"
            label="ILLUSTRATIVE SCENARIOS / أمثلة توضيحية"
            title="مسائل قد تحتاج إلى فحص قانوني وفني."
            href="/cases"
            hrefLabel="كل الأمثلة"
            note="السيناريوهات التالية افتراضية لشرح طريقة التفكير، وليست قضايا حقيقية أو نتائج حققها المكتب."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {cases.map((c, i) => (
              <article key={c.slug} className="card flex h-full flex-col" data-reveal style={{ '--d': (i * 70) + 'ms' }}>
                <p className="mono text-accent">{c.sector}</p>
                <h3 className="mt-4 font-display text-[19px] font-bold leading-[1.55]">{c.title}</h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-[1.95] text-ink/70">{c.summary}</p>
                <Link href="/cases" className="mono mt-5 inline-flex text-ink/70 no-underline">كيف نفحص المسألة؟ ←</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHead
              num="٠٥"
              label="QUESTIONS / أسئلة"
              title="قبل أن تبدأ."
              note="إجابات عامة عن التحكيم ومطالبات المشاريع والمستندات والأتعاب."
              compact
            />
            <Link href="/faq" className="btn mt-7">كل الأسئلة الشائعة</Link>
          </div>
          <div className="lg:col-span-8" data-reveal><RoleFaq limit={4} /></div>
        </div>
      </section>

      <section className="border-t-2 border-ink py-10 md:py-14">
        <div className="frame">
          <SectionHead
            num="٠٦"
            label="LEGAL NOTES / مقالات"
            title="معلومات تساعدك على فهم المسألة."
            href="/insights"
            hrefLabel="كل المقالات"
            note="محتوى توعوي عام، لا يحل محل مراجعة العقد والوقائع والأنظمة ذات الصلة."
          />
          <div className="mt-10 grid gap-0 border-t-2 border-ink md:grid-cols-3">
            {articles.map((x, i) => (
              <Link key={x.slug} href={'/insights/' + x.slug} className={'group flex flex-col justify-between border-b border-ink/20 py-6 no-underline md:border-b-0 md:py-8 md:pe-6 ' + (i > 0 ? 'md:border-s md:border-ink/20 md:ps-6' : '')} data-reveal style={{ '--d': (i * 70) + 'ms' }}>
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

      <section className="fawaz-final-cta">
        <div className="frame fawaz-final-cta-inner">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="fawaz-final-cta-kicker">START / ابدأ</p>
              <h2 className="d2 mt-4 max-w-xl">ابدأ من الوقائع، لا من التخمين.</h2>
              <p className="fawaz-final-cta-copy mt-4 max-w-xl text-[15px] leading-[2]">
                أرسل وصفًا مختصرًا للمسألة. بعد مراجعته نوضح لك إن كان ضمن نطاق العمل وما الخطوة التالية. لا تبدأ أي خدمة قبل الاتفاق كتابةً على نطاقها وأتعابها.
              </p>
            </div>
            <div className="lg:col-span-5 lg:pt-12 fawaz-final-cta-side">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="fawaz-cta-contact flex-1">اكتب المسألة</Link>
                <a href={site.whatsapp} className="fawaz-cta-whatsapp flex-1" target="_blank" rel="noopener noreferrer">تواصل عبر واتساب</a>
              </div>
              <dl className="fawaz-final-cta-details mt-8 space-y-3 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="mono text-paper/60">المقر</dt>
                  <dd className="text-[12.5px] text-paper/80">{site.address}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="mono text-paper/60">المواعيد</dt>
                  <dd className="text-[12.5px] text-paper/80">{site.hours}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

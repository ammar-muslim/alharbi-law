import Link from 'next/link';
import FaqAccordion from '../../components/FaqAccordion';
import RoleNote from '../../components/RoleNote';
import { faqs } from '../../lib/faq';
import { site } from '../../lib/site';

export const metadata = {
  title: 'أسئلة شائعة',
  description:
    'عشرة أسئلة تُسأل قبل أول مكالمة: التحكيم مقابل القضاء، الإشعارات، تمديد المدة، غرامات التأخير، الأتعاب، والمستندات المطلوبة.',
};

export default function FaqPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-10 md:py-16">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / أسئلة
          </p>
          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h1 className="d1 max-w-3xl">عشرة أسئلة، <span className="text-accent">وإجابات كاملة</span>.</h1>
              <p className="lead mt-6 max-w-2xl">
                ليست أسئلة تسويقية. هذه هي الأسئلة التي تُسأل في أول مكالمة، مكتوبة بإجابات كاملة لأن
                الجواب المختصر يخلق توقعًا خاطئًا.
              </p>
            </div>
            <aside className="lg:col-span-5 lg:pt-3">
              <p className="mono border-t-2 border-ink pt-3 text-ink/58">المحاور / THEMES</p>
              <ul className="mt-2">
                {[
                  ['01', 'التحكيم مقابل القضاء'],
                  ['02', 'الإشعارات والمهل'],
                  ['03', 'التأخير والغرامات'],
                  ['04', 'الأتعاب والمستندات'],
                ].map(([n, v]) => (
                  <li key={n} className="flex items-baseline justify-between gap-4 border-b border-ink/20 py-3">
                    <span className="mono text-ink/65" dir="ltr">{n}</span>
                    <span className="text-[13.5px] text-ink/80">{v}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <FaqAccordion items={faqs} level={2} />
            <RoleNote />
          </div>
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 border-2 border-ink p-6">
              <p className="mono text-accent">STILL ASKING / سؤال آخر</p>
              <p className="mt-3 text-[14px] leading-[1.95] text-ink/75">
                إذا لم يكن سؤالك هنا، اكتبه كما هو. الرد يأتي خلال {site.reply}، وإذا كان السؤال
                خارج تخصصي أقول ذلك مباشرة.
              </p>
              <Link href="/contact" className="btn btn-solid mt-5 w-full">اكتب سؤالك</Link>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn mt-3 w-full">واتساب</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

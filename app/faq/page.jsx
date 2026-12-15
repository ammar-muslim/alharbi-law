import Link from 'next/link';
import FaqAccordion from '../../components/FaqAccordion';
import RoleNote from '../../components/RoleNote';
import { faqs } from '../../lib/faq';
import { site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/faq/' },
  title: 'أسئلة شائعة',
  description: 'إجابات عامة عن التحكيم ومطالبات التأخير وعقود المقاولات والأتعاب والمستندات.',
};

export default function FaqPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/60"><Link href="/" className="ulink">الرئيسية</Link> / أسئلة شائعة</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h1 className="d1 max-w-3xl">أسئلة <span className="text-accent">قبل التواصل</span>.</h1>
              <p className="lead mt-6 max-w-2xl">
                معلومات أولية تساعدك على فهم بعض المسائل المتكررة في عقود ومشاريع الإنشاءات. تختلف الإجابة القانونية بحسب العقد والوقائع والأنظمة واجبة التطبيق.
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

      <section className="py-9 md:py-12">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <FaqAccordion items={faqs} level={2} />
            <RoleNote />
            <p className="mt-6 border-s-2 border-accent ps-4 text-[12.5px] leading-[1.9] text-ink/60">
              هذه إجابات توعوية عامة وليست رأيًا قانونيًا في واقعة محددة. لا تعتمد عليها قبل مراجعة العقد والمستندات والأنظمة ذات الصلة.
            </p>
          </div>
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 border-2 border-ink p-6">
              <p className="mono text-accent">STILL ASKING / سؤال آخر</p>
              <p className="mt-3 text-[14px] leading-[1.95] text-ink/75">
                إذا لم تجد سؤالك هنا، اكتب وصفًا مختصرًا للمسألة، وسنوضح لك ما المعلومات اللازمة للفحص الأولي.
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

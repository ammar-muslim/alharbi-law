import Link from 'next/link';
import SectionHead from '../../components/SectionHead';
import RoleServices from '../../components/RoleServices';
import { services } from '../../lib/services';
import { site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/services/' },
  title: 'الخدمات',
  description:
    'أربع خدمات في نزاعات الإنشاءات: التحكيم، مطالبات التأخير وتمديد المدة، صياغة ومراجعة العقود، والغرامات والشرط الجزائي.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/75">
            <Link href="/" className="ulink">الرئيسية</Link> / الخدمات
          </p>
          <h1 className="d1 mt-6 max-w-3xl">
            أربع مسائل، <span className="text-accent">وأربع طرق</span> للعمل عليها.
          </h1>
          <p className="lead mt-6 max-w-2xl">
            يركز نطاق العمل على مسائل التحكيم ومطالبات المشاريع ومراجعة عقود الإنشاءات. لكل خدمة خطوات ومستندات وأسئلة تسبق بدء العمل، ويختلف ترتيب الأولويات بحسب موقعك في المشروع.
          </p>
        </div>
      </section>

      <section className="py-9 md:py-12">
        <div className="frame">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <RoleServices />
            </div>
            <aside className="lg:col-span-4">
              <div className="border-2 border-ink p-6">
                <p className="mono text-accent">NOT SURE / لا تعرف؟</p>
                <p className="mt-3 text-[14px] leading-[1.95] text-ink/75">
                  كثير من الملفات تبدأ بسؤال واحد: هل هذه مسألة تحكيم أم مطالبة أم عقد؟ يساعدك التواصل الأولي على وصف المسألة وتحديد ما يلزم لفحصها، ثم يُوضح نطاق العمل والأتعاب كتابةً قبل البدء.
                </p>
                <Link href="/contact" className="btn btn-solid mt-5 w-full">ابدأ بوصف المسألة</Link>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mono mt-4 block text-center text-ink/65">
                  واتساب ← رسالة جاهزة
                </a>
              </div>
              <div className="mt-6 border-t-2 border-ink pt-4">
                <p className="mono mb-3 text-ink/58">ملفات مرتبطة</p>
                <ul className="space-y-2">
                  <li><Link href="/insights/arbitration-clause" className="ulink text-[13px] text-ink/75">شرط التحكيم الذي لا يُنفَّذ</Link></li>
                  <li><Link href="/insights/delay-analysis" className="ulink text-[13px] text-ink/75">تحليل التأخير والسجلات</Link></li>
                  <li><Link href="/insights/penalty-clause" className="ulink text-[13px] text-ink/75">الشرط الجزائي وغرامات التأخير</Link></li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

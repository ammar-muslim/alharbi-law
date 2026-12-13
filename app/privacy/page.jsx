import Link from 'next/link';
import { site } from '../../lib/site';

export const metadata = {
  title: 'سياسة الخصوصية',
  description: 'كيف يتعامل مكتب الفواز للمحاماة مع البيانات المرسلة عبر الموقع.',
};

const sections = [
  {
    t: 'ما نجمعه',
    d: 'ما تكتبه في نموذج التواصل: الاسم، والجهة إن ذكرتها، ووسيلة التواصل، ووصف المسألة. لا نجمع بيانات أخرى عن زيارتك، ولا نستخدم أدوات تتبّع إعلانية.',
  },
  {
    t: 'لماذا نجمعه',
    d: 'لغرض واحد: الرد على استفسارك وتقييم إن كانت المسألة داخلة في تخصص المكتب. لا نستخدم بياناتك في تسويق ولا نرسل رسائل دورية دون طلب منك.',
  },
  {
    t: 'كيف يُرسل النموذج',
    d: 'النموذج يفتح تطبيق البريد في جهازك، والرسالة تبقى عندك حتى تضغط إرسال. لا يُخزَّن شيء على الموقع نفسه.',
  },
  {
    t: 'من يطّلع عليها',
    d: 'من يعمل على الملف داخل المكتب فقط. لا تُشارك بياناتك مع أي جهة خارجية إلا إذا أوجبت ذلك مسألة قانونية أو طلبتَ ذلك بنفسك.',
  },
  {
    t: 'مدة الاحتفاظ',
    d: 'نحتفظ بالمراسلات للمدة التي تستوجبها طبيعة الملف. ويمكنك طلب حذفها في أي وقت عبر البريد أدناه.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="frame py-12 md:py-16">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / سياسة الخصوصية
          </p>
          <h1 className="d1 mt-6 max-w-3xl">سياسة <span className="text-accent">الخصوصية</span>.</h1>
          <p className="lead mt-6 max-w-2xl">
            مختصرة عن قصد: ما نجمعه، ولماذا، ومن يطّلع عليه.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame max-w-3xl">
          {sections.map((s, i) => (
            <div key={s.t} className="border-b border-ink/15 py-6" data-reveal style={{ '--d': `${i * 60}ms` }}>
              <div className="flex items-baseline gap-4">
                <span className="mono text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="text-[17px] font-bold">{s.t}</h2>
              </div>
              <p className="mt-2 ps-9 text-[14px] leading-[2] text-ink/80">{s.d}</p>
            </div>
          ))}
          <p className="mt-8 text-[13.5px] leading-[1.95] text-ink/70">
            لأي طلب يخص بياناتك:{' '}
            <a href={`mailto:${site.email}`} className="ulink text-accent" dir="ltr">{site.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}

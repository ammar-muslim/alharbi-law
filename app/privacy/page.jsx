import Link from 'next/link';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/privacy/' },
  title: 'سياسة الخصوصية',
  description: 'معلومات عن البيانات التي يكتبها الزائر في نموذج التواصل وكيفية انتقالها إلى واتساب.',
};

const sections = [
  {
    t: 'ما الذي يكتبه الزائر؟',
    d: 'قد يتضمن الاستفسار الاسم والجهة والصفة في المشروع ووسيلة الرد ونوع المسألة والوصف المختصر الذي يختاره الزائر إرساله.',
  },
  {
    t: 'كيف تعمل استمارة التواصل؟',
    d: 'لا يرسل النموذج البيانات إلى خادم تابع لهذا الموقع ولا يخزنها فيه. عند المتابعة يُفتح تطبيق واتساب برسالة مُعدة مسبقًا، ولا تُرسل الرسالة إلا إذا ضغط الزائر زر الإرسال داخل واتساب.',
  },
  {
    t: 'خدمة خارجية',
    d: 'بعد الانتقال إلى واتساب، تخضع الرسالة لمعالجة الخدمة وسياسة الخصوصية الخاصة بواتساب. لا يتحكم هذا الموقع في طريقة معالجة واتساب للبيانات.',
  },
  {
    t: 'المستندات السرية',
    d: 'لا ترسل عقودًا أو مستندات أو بيانات حساسة في أول استفسار. تُحدد قناة مناسبة لتبادل المستندات بعد مناقشة المسألة والاتفاق على الخطوة التالية.',
  },
  {
    t: 'هل ينشأ توكيل بمجرد التواصل؟',
    d: 'إرسال استفسار أو رسالة لا يعني قبول التوكيل ولا ينشئ بذاته علاقة محاماة أو التزامًا بتقديم خدمة. يبدأ أي تكليف بعد فحص التعارض والاتفاق المكتوب على نطاق العمل والأتعاب.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/75"><Link href="/" className="ulink">الرئيسية</Link> / سياسة الخصوصية</p>
          <h1 className="d1 mt-6 max-w-3xl">سياسة <span className="text-accent">الخصوصية</span>.</h1>
          <p className="lead mt-6 max-w-2xl">توضح هذه الصفحة ما يحدث عند استخدام نموذج التواصل والانتقال إلى واتساب.</p>
        </div>
      </section>
      <section className="py-9 md:py-12">
        <div className="frame max-w-3xl">
          {sections.map((s, i) => (
            <div key={s.t} className="border-b border-ink/15 py-6" data-reveal style={{ '--d': (i * 60) + 'ms' }}>
              <div className="flex items-baseline gap-4">
                <span className="mono text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="text-[17px] font-bold">{s.t}</h2>
              </div>
              <p className="mt-2 ps-9 text-[14px] leading-[2] text-ink/80">{s.d}</p>
            </div>
          ))}
          <p className="mt-8 text-[12.5px] leading-[1.9] text-ink/75">للاستفسارات المتعلقة باستخدام الموقع، استخدم صفحة التواصل. لا ترسل معلومات سرية عبر نموذج الاستفسار الأولي.</p>
        </div>
      </section>
    </>
  );
}

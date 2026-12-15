import Link from 'next/link';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/careers/' },
  title: 'العمل معنا',
  description: 'معلومات عن فرص التعاون المهني في مكتب الفواز للمحاماة، وما تنشره الصفحة عند توفر فرصة عمل أو تدريب.',
};

export default function CareersPage() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/75"><Link href="/" className="ulink">الرئيسية</Link> / العمل معنا</p>
          <h1 className="d1 mt-6 max-w-3xl">العمل <span className="text-accent">معنا</span>.</h1>
          <p className="lead mt-6 max-w-2xl">
            تُعلن فرص التعاون عند اعتماد احتياج فعلي وتحديد مسؤولياته ومتطلباته. لا توجد في الوقت الحالي وظيفة أو فرصة تدريب معلنة على هذا الموقع.
          </p>
        </div>
      </section>
      <section className="py-9 md:py-12">
        <div className="frame max-w-3xl">
          <div className="border-t-2 border-ink py-6">
            <p className="mono text-accent">COLLABORATION / التعاون المهني</p>
            <h2 className="d2 mt-4">هل ترغب في التعريف بخبرتك؟</h2>
            <p className="mt-4 text-[14px] leading-[2] text-ink/70">
              يمكن إرسال استفسار مختصر عبر صفحة التواصل لتحديد طريقة مشاركة السيرة المهنية عند وجود فرصة مناسبة. لا ترسل وثائق شخصية أو بيانات حساسة عبر الرسالة الأولى.
            </p>
            <Link href="/contact" className="btn btn-solid mt-6">تواصل مع المكتب</Link>
          </div>
        </div>
      </section>
    </>
  );
}

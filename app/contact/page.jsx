import Link from 'next/link';
import ContactForm from '../../components/ContactForm';
import { site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/contact/' },
  title: 'تواصل',
  description: 'ابدأ بوصف مختصر لمسألة في مشروع إنشائي، ثم تعرّف إلى الخطوة التالية ونطاق العمل قبل التعاقد.',
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/60"><Link href="/" className="ulink">الرئيسية</Link> / تواصل</p>
          <h1 className="d1 mt-6 max-w-3xl">ابدأ بوصف المسألة، <span className="text-accent">لا بإرسال الملف كله</span>.</h1>
          <p className="lead mt-6 max-w-2xl">
            اذكر المشروع، ودورك فيه، وما الذي حدث، وما الذي تحتاج إلى اتخاذ قرار بشأنه. لا ترسل مستندات سرية قبل الاتفاق على قناة مناسبة لتبادلها.
          </p>
        </div>
      </section>

      <section className="py-9 md:py-12">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <span aria-hidden className="h-2 w-2 bg-accent" />
              <p className="mono text-ink/65">INITIAL ENQUIRY / استفسار أولي</p>
            </div>
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <div className="border-2 border-ink p-6">
              <p className="mono text-accent">WHAT HAPPENS NEXT / ماذا بعد؟</p>
              <ol className="mt-4 space-y-4">
                {[
                  ['١', 'تصل الرسالة إلى واتساب بعد أن تضغط إرسال من تطبيقك.'],
                  ['٢', 'تُراجع المعلومات الأولية لتحديد ما إذا كانت المسألة ضمن نطاق التخصص.'],
                  ['٣', 'إذا كان المكتب مناسبًا، تُوضح المستندات المطلوبة والخطوة التالية.'],
                  ['٤', 'يُرسل نطاق العمل والأتعاب كتابةً قبل بدء أي خدمة.'],
                ].map(([n, t]) => (
                  <li key={n} className="flex gap-3 border-b border-ink/15 pb-3 text-[13.5px] leading-[1.9] text-ink/80">
                    <span className="mono text-accent">{n}</span><span>{t}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 border-t-2 border-ink pt-5">
              <p className="mono mb-3 text-ink/58">نطاق الموقع</p>
              <p className="text-[14px] leading-[1.9] text-ink/80">{site.address}</p>
              <p className="mt-2 text-[13px] leading-[1.9] text-ink/60">{site.addressLine2}</p>
              <p className="mono mt-4 text-ink/58">{site.hours}</p>
            </div>

            <div className="mt-6 border-2 border-ink p-5">
              <p className="mono text-accent">BEFORE YOU SEND / قبل الإرسال</p>
              <p className="mt-3 text-[13.5px] leading-[1.95] text-ink/75">
                إرسال استفسار لا يعني قبول التوكيل أو نشوء علاقة محاماة، ولا يُعد رأيًا قانونيًا. يبدأ التمثيل بعد فحص التعارض والاتفاق المكتوب على نطاق العمل والأتعاب.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

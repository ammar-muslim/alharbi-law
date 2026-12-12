import Link from 'next/link';
import ContactForm from '../../components/ContactForm';
import { site } from '../../lib/site';

export const metadata = {
  title: 'تواصل',
  description: 'اكتب المسألة في سطرين، أو اتصل بالمكتب. الرياض — حي الصحافة، الأحد إلى الخميس.',
};

export default function ContactPage() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('حي الصحافة الرياض طريق الملك عبدالعزيز')}`;

  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-10 md:py-16">
          <p className="mono text-ink/60">
            <Link href="/" className="ulink">الرئيسية</Link> / تواصل
          </p>
          <h1 className="d1 mt-6 max-w-3xl">اكتب المسألة <span className="text-accent">في سطرين</span>.</h1>
          <p className="lead mt-6 max-w-2xl">
            لا تحتاج ترتيب المستندات قبل أول رسالة. تحتاج أن تقول: ما المشروع، وما الحدث، ومتى
            تقريبًا. الرد الأولي خلال {site.reply}.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <span aria-hidden className="h-2 w-2 bg-accent" />
              <p className="mono text-ink/65">FORM / نموذج</p>
            </div>
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <div className="border-2 border-ink p-6">
              <p className="mono text-accent">DIRECT / مباشر</p>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="mono text-ink/58">الهاتف</dt>
                  <dd className="mono mt-1 text-[14px]">
                    <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="ulink" dir="ltr">{site.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt className="mono text-ink/58">البريد</dt>
                  <dd className="mono mt-1 text-[13px] break-all">
                    <a href={`mailto:${site.email}`} className="ulink" dir="ltr">{site.email}</a>
                  </dd>
                </div>
                <div>
                  <dt className="mono text-ink/58">واتساب</dt>
                  <dd className="mt-1">
                    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mono ulink text-[13px]">
                      رسالة جاهزة ←
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono text-ink/58">العنوان</dt>
                  <dd className="mt-1 text-[13.5px] leading-[1.9] text-ink/80">
                    {site.address}
                    <br />
                    {site.addressLine2}
                  </dd>
                </div>
                <div>
                  <dt className="mono text-ink/58">الموقع</dt>
                  <dd className="mt-1">
                    <a href={mapHref} target="_blank" rel="noopener noreferrer" className="ulink text-[13px] text-ink/80">
                      افتح على الخريطة ←
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t-2 border-ink pt-5">
              <p className="mono mb-3 text-ink/58">ساعات العمل</p>
              <ul className="space-y-2 text-[13.5px]">
                <li className="flex items-baseline justify-between border-b border-ink/15 pb-2">
                  <span>الأحد – الخميس</span>
                  <span className="mono" dir="ltr">09:00 — 18:00</span>
                </li>
                <li className="flex items-baseline justify-between border-b border-ink/15 pb-2">
                  <span>الجمعة والسبت</span>
                  <span className="text-ink/65">بموعد مسبق</span>
                </li>
              </ul>
              <p className="mono mt-4 text-ink/58">بتوقيت الرياض (GMT+3)</p>
            </div>

            <div className="mt-6 border-2 border-ink p-5">
              <p className="mono text-accent">FIRST CALL / مكالمة أولى</p>
              <p className="mt-3 text-[13.5px] leading-[1.95] text-ink/75">
                عشرون دقيقة بلا مقابل: تشرح المسألة، وأقول لك بصراحة إن كان تخصصي مناسبًا أو تحتاج
                غيري — قبل أي أتعاب وقبل أي مستندات.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

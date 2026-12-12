import Link from 'next/link';
import FaqList from '../../components/FaqList';
import { faqs } from '../../lib/data';

export const metadata = { title: 'أسئلة' };

export default function Faq() {
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap py-14">
          <p className="kicker mb-4">أسئلة</p>
          <h1 className="h1 max-w-2xl mb-5">أسئلة قبل الخطوة الأولى.</h1>
          <p className="p max-w-xl">إجابات مختصرة عن طريقة العمل والأتعاب وما أحتاجه منك.</p>
        </div>
      </section>
      <section className="wrap py-14 lg:max-w-3xl">
        <FaqList items={faqs} />
        <div className="mt-10 rounded-xs bg-forest p-7 text-sand">
          <p className="font-display text-[16px] mb-2">سؤالك غير موجود؟</p>
          <p className="mb-5 text-[13px] leading-[2] text-sand/70">اكتبه على واتساب، وأرد عليه بنفسي.</p>
          <Link href="/contact" className="btn-wa">تواصل</Link>
        </div>
      </section>
    </>
  );
}

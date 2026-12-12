import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[55vh] flex-col justify-center py-20">
      <p className="kicker mb-4">خطأ ٤٠٤</p>
      <h1 className="h1 mb-4">هذه الصفحة غير موجودة.</h1>
      <p className="p max-w-lg mb-7">قد يكون الرابط قديمًا. يمكنك العودة للرئيسية أو مراجعة الخدمات.</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn-solid">الرئيسية</Link>
        <Link href="/services" className="btn-line">الخدمات</Link>
        <a href="https://wa.me/966550000000" className="btn-wa">واتساب</a>
      </div>
    </section>
  );
}

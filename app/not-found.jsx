import Link from 'next/link';

export const metadata = { title: 'صفحة غير موجودة' };

export default function NotFound() {
  return (
    <section className="border-b-2 border-ink">
      <div className="frame py-20 md:py-28">
        <p className="mono text-accent">404 / NOT FOUND</p>
        <h1 className="d1 mt-6 max-w-2xl">هذه الصفحة غير موجودة.</h1>
        <p className="lead mt-5 max-w-xl">
          ربما تغيّر الرابط أو حُذفت الصفحة. من هنا يمكنك العودة إلى الخدمات أو كتابة المسألة.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">الرئيسية</Link>
          <Link href="/services" className="btn">الخدمات</Link>
        </div>
      </div>
    </section>
  );
}

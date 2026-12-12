import { site } from '../../lib/site';

export const metadata = { title: 'تواصل' };

export default function Contact() {
  return (
    <>
      <section className="border-b border-forest/12">
        <div className="wrap py-14">
          <p className="kicker mb-4">تواصل</p>
          <h1 className="h1 max-w-2xl mb-5">اكتب المسألة في سطرين.</h1>
          <p className="p max-w-xl">أرد خلال ٢٤ ساعة عمل. لو كان تخصصي غير مناسب، أقول لك من أول مكالمة.</p>
        </div>
      </section>
      <section className="wrap grid gap-12 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <form className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block"><span className="mb-2 block text-[12px] text-sage">الاسم</span><input required className="w-full rounded-xs border border-forest/15 bg-white px-4 py-3 text-sm outline-none focus:border-copper" /></label>
              <label className="block"><span className="mb-2 block text-[12px] text-sage">رقم الهاتف</span><input required type="tel" dir="ltr" className="w-full rounded-xs border border-forest/15 bg-white px-4 py-3 text-sm outline-none focus:border-copper" /></label>
            </div>
            <label className="block"><span className="mb-2 block text-[12px] text-sage">نوع المسألة</span>
              <select className="w-full rounded-xs border border-forest/15 bg-white px-4 py-3 text-sm outline-none focus:border-copper">
                <option>تحكيم إنشاءات</option><option>مطالبة تأخير</option><option>مراجعة عقد</option><option>تسوية</option><option>غير ذلك</option>
              </select>
            </label>
            <label className="block"><span className="mb-2 block text-[12px] text-sage">المسألة في سطرين</span><textarea required rows={5} className="w-full rounded-xs border border-forest/15 bg-white px-4 py-3 text-sm outline-none focus:border-copper" /></label>
            <button type="submit" className="btn-solid">إرسال</button>
            <p className="text-[11.5px] text-forest/50">نموذج تجريبي لا يُرسل بيانات إلى أي جهة.</p>
          </form>
        </div>
        <div className="lg:col-span-5">
          <div className="panel p-6">
            <p className="kicker mb-3">مباشرة</p>
            <a href={site.whatsapp} className="btn-wa w-full">واتساب</a>
            <ul className="mt-6 space-y-3 text-[13px] text-forest/75">
              <li dir="ltr" className="text-right">{site.phone}</li>
              <li>{site.email}</li>
              <li>{site.hours}</li>
              <li>{site.city}</li>
            </ul>
            <p className="small mt-4">بيانات القيد ورقم الترخيص تُضاف عند التسليم.</p>
          </div>
        </div>
      </section>
    </>
  );
}

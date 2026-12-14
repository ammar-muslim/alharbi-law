'use client';
import { useState } from 'react';
import { site } from '../lib/site';

const subjects = [
  'تحكيم أو نزاع قائم',
  'مطالبة تأخير أو تمديد مدة',
  'مراجعة عقد قبل التوقيع',
  'أعمال إضافية أو مستحقات',
  'غرامة تأخير أو شرط جزائي',
  'مسألة أخرى',
];

export default function ContactForm() {
  const [sent, setSent] = useState('');
  const [error, setError] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || '').trim();
    const org = String(data.get('org') || '').trim();
    const side = String(data.get('side') || '').trim();
    const reach = String(data.get('reach') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (name.length < 2 || reach.length < 5 || message.length < 20) {
      setError('أكمل الاسم ووسيلة التواصل، واكتب وصفًا من سطرين على الأقل.');
      return;
    }

    const body = [
      'استفسار من موقع مكتب الفواز للمحاماة',
      'الاسم: ' + name,
      org ? 'الجهة: ' + org : null,
      side ? 'الصفة: ' + side : null,
      'وسيلة الرد: ' + reach,
      'نوع المسألة: ' + subject,
      '',
      message,
      '',
      'أرجو توضيح الخطوة التالية والمعلومات اللازمة للفحص الأولي.',
    ].filter(Boolean).join('\n');

    const href = site.whatsapp.split('?')[0] + '?text=' + encodeURIComponent(body);
    setError('');
    setSent(href);
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={onSubmit} className="mt-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mono mb-2 block text-ink/65">الاسم</span>
          <input name="name" required minLength={2} className="field" placeholder="الاسم الكامل" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink/65">الجهة (اختياري)</span>
          <input name="org" className="field" placeholder="اسم الشركة أو المشروع" autoComplete="organization" />
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink/65">صفتك في المشروع</span>
          <select name="side" className="field" defaultValue="مقاول">
            <option>مقاول</option>
            <option>مقاول باطن</option>
            <option>مالك أو مطوّر</option>
            <option>استشاري</option>
            <option>أخرى</option>
          </select>
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink/65">رقم الهاتف أو البريد للرد</span>
          <input name="reach" required minLength={5} className="field" placeholder="وسيلة التواصل المناسبة" autoComplete="email" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mono mb-2 block text-ink/65">نوع المسألة</span>
          <select name="subject" className="field" defaultValue={subjects[0]}>
            {subjects.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mono mb-2 block text-ink/65">وصف المسألة</span>
          <textarea name="message" rows={6} required minLength={20} className="field resize-y" placeholder="ما المشروع؟ ما الذي حدث؟ متى تقريبًا؟ وما الذي تحتاجه الآن؟" />
        </label>
      </div>

      <p className="mt-4 text-[12px] leading-[1.9] text-ink/60">
        لا ترسل عقودًا أو مستندات سرية في هذه المرحلة. ابدأ بوصف مختصر فقط؛ وتُحدد قناة تبادل المستندات بعد الاتفاق على الخطوة التالية.
      </p>
      {error ? <p className="mt-4 border-s-2 border-accent ps-3 text-[13px] text-accent" role="alert">{error}</p> : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-accent">متابعة إلى واتساب</button>
        <p className="mono text-ink/60">ستُفتح رسالة جاهزة، ولن تُرسل إلا بعد ضغطك على إرسال داخل واتساب.</p>
      </div>

      {sent ? (
        <p className="mt-4 border-2 border-ink p-4 text-[13px] leading-[1.9] text-ink/75" role="status">
          إذا لم تُفتح نافذة واتساب، <a href={sent} target="_blank" rel="noopener noreferrer" className="ulink text-accent">افتح الرسالة من هنا</a>.
        </p>
      ) : null}
    </form>
  );
}

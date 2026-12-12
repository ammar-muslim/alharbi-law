'use client';
import { useState } from 'react';
import { site } from '../lib/site';

const subjects = [
  'تحكيم أو نزاع قائم',
  'مطالبة تأخير',
  'مراجعة عقد قبل التوقيع',
  'غرامة أو شرط جزائي',
  'استشارة محدودة',
];

export default function ContactForm() {
  const [sent, setSent] = useState(null);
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

    if (name.length < 2 || message.length < 20) {
      setError('الاسم مطلوب، ووصف المسألة يحتاج سطرين على الأقل.');
      return;
    }
    setError('');
    const body = [
      `الاسم: ${name}`,
      org ? `الجهة: ${org}` : null,
      side ? `الصفة: ${side}` : null,
      reach ? `للتواصل: ${reach}` : null,
      `نوع المسألة: ${subject}`,
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const href = `mailto:${site.email}?subject=${encodeURIComponent('مسألة — ' + subject)}&body=${encodeURIComponent(body)}`;
    setSent(href);
    window.location.href = href;
  }

  return (
    <form onSubmit={onSubmit} className="mt-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mono mb-2 block text-ink/55">الاسم</span>
          <input name="name" required className="field" placeholder="الاسم الكامل" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink/55">الجهة</span>
          <input name="org" className="field" placeholder="شركة أو مكتب" autoComplete="organization" />
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink/55">الصفة</span>
          <select name="side" className="field" defaultValue="مقاول">
            <option>مقاول</option>
            <option>مالك</option>
            <option>استشاري</option>
            <option>أخرى</option>
          </select>
        </label>
        <label className="block">
          <span className="mono mb-2 block text-ink/55">البريد أو الجوال</span>
          <input name="reach" className="field" placeholder="للرد عليك" autoComplete="email" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mono mb-2 block text-ink/55">نوع المسألة</span>
          <select name="subject" className="field" defaultValue={subjects[0]}>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mono mb-2 block text-ink/55">وصف المسألة</span>
          <textarea
            name="message"
            rows={6}
            required
            className="field resize-y"
            placeholder="ما المشروع، وما الحدث، ومتى تقريبًا. لا تحتاج ترتيب المستندات."
          />
        </label>
      </div>

      {error ? <p className="mt-4 border-s-2 border-accent ps-3 text-[13px] text-accent">{error}</p> : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-accent">إرسال المسألة</button>
        <p className="mono text-ink/45">يفتح تطبيق البريد لديك والرسالة جاهزة</p>
      </div>

      {sent ? (
        <p className="mt-4 border-2 border-ink p-4 text-[13px] leading-[1.9] text-ink/75">
          لم يُفتح تطبيق البريد؟{' '}
          <a href={sent} className="ulink text-accent">اضغط هنا لإرسال المسألة</a>{' '}
          أو راسلنا مباشرة على{' '}
          <span className="mono" dir="ltr">{site.email}</span>.
        </p>
      ) : null}
    </form>
  );
}

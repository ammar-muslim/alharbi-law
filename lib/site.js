export const BASE = '/alharbi-law';

export const WA_MESSAGE =
  'السلام عليكم، أرغب في حجز مكالمة أولى بخصوص مسألة في مشروع (تحكيم / مطالبة تأخير / عقد).';

export const site = {
  name: 'مشاري بن عبدالرحمن الفواز',   // ← الاسم الوحيد: بدّله هنا فقط
  partner: 'عمر بن حمد المزيد',
  full: 'مكتب الفواز للمحاماة',
  fullEn: 'AL-FAWWAZ LAW OFFICE',
  line: 'تحكيم ومنازعات الإنشاءات',
  tagline: 'مكتب فردي متخصص — الرياض',
  whatsapp: `https://wa.me/201029167957?text=${encodeURIComponent(WA_MESSAGE)}`,
  email: 'ammarsbus@gmail.com',
  address: 'طريق الملك عبدالعزيز، حي الصحافة، الرياض ١٣٣٢١',
  addressLine2: 'الدور ١٤، مكتب ١٤٠٢',
  hours: 'الأحد – الخميس، ٩:٠٠ – ١٨:٠٠',
  hoursNote: 'الجمعة والسبت بموعد مسبق',
  coords: '24.7736°N / 46.6423°E',
};

export const nav = [
  { href: '/', label: 'الرئيسية' },
  { href: '/services', label: 'الخدمات' },
  { href: '/cases', label: 'ملفات' },
  { href: '/about', label: 'المكتب' },
  { href: '/team', label: 'الفريق' },
  { href: '/insights', label: 'مقالات' },
  { href: '/faq', label: 'أسئلة' },
  { href: '/contact', label: 'تواصل' },
];

export function a(path = '') {
  return BASE + path;
}

export const ar = (n) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
export const pad = (n) => ar(String(n).padStart(2, '0'));

export const lat = (str) =>
  String(str).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

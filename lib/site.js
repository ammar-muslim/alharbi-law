export const BASE = '/alharbi-law';

export const WA_MESSAGE =
  'السلام عليكم، أرغب في الاستفسار عن مسألة قانونية مرتبطة بمشروع إنشائي. ما المعلومات المطلوبة لتحديد الخطوة المناسبة؟';

export const site = {
  name: 'مكتب الفواز للمحاماة',
  full: 'مكتب الفواز للمحاماة',
  fullEn: 'AL FAWWAZ LAW OFFICE',
  line: 'التحكيم ومنازعات الإنشاءات',
  tagline: 'مكتب محاماة متخصص — الرياض',
  whatsapp: 'https://wa.me/201029167957?text=' + encodeURIComponent(WA_MESSAGE),
  email: null,
  address: 'الرياض، المملكة العربية السعودية',
  addressLine2: 'يُحدَّد عنوان الاجتماع عند تأكيد الموعد',
  hours: 'المواعيد بالتنسيق المسبق',
  hoursNote: 'لا يُعتمد موعد قبل تأكيده',
  coords: '',
};

export const nav = [
  { href: '/', label: 'الرئيسية' },
  { href: '/services', label: 'الخدمات' },
  { href: '/cases', label: 'مسائل المشاريع' },
  { href: '/about', label: 'منهج المكتب' },
  { href: '/team', label: 'المسؤوليات' },
  { href: '/insights', label: 'مقالات' },
  { href: '/faq', label: 'أسئلة شائعة' },
  { href: '/contact', label: 'تواصل' },
];

export function a(path = '') { return BASE + path; }
export const ar = (n) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
export const pad = (n) => ar(String(n).padStart(2, '0'));
export const lat = (str) => String(str).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

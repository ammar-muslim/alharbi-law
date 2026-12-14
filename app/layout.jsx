import './globals.css';
import './experience.css';
import { Amiri, Cairo } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RevealEngine from '../components/RevealEngine';
import WhatsAppFab from '../components/WhatsAppFab';
import { RoleProvider } from '../components/RoleProvider';
import { site } from '../lib/site';

const display = Amiri({ subsets: ['arabic', 'latin'], weight: ['400', '700'], variable: '--font-display', display: 'swap' });
const body = Cairo({ subsets: ['arabic', 'latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-body', display: 'swap' });
const mono = Cairo({ subsets: ['arabic', 'latin'], weight: ['600'], variable: '--font-mono', display: 'swap' });
const SITE_URL = 'https://ammar-muslim.github.io/alharbi-law';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.full + ' — ' + site.line + ' | الرياض', template: '%s | ' + site.full },
  description: 'مكتب محاماة يركز على التحكيم ومنازعات الإنشاءات ومطالبات المشاريع ومراجعة عقود المقاولات.',
  keywords: ['تحكيم إنشاءات', 'مطالبات تأخير', 'عقود مقاولات', 'منازعات مشاريع', 'غرامات تأخير'],
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: SITE_URL + '/',
    siteName: site.full,
    title: site.full + ' — ' + site.line,
    description: 'معلومات عن خدمات التحكيم ومنازعات الإنشاءات ومراجعة عقود المشاريع.',
  },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#17332f' };

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={display.variable + ' ' + body.variable + ' ' + mono.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LegalService',
          name: site.full,
          alternateName: site.fullEn,
          url: SITE_URL + '/',
          areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
          address: { '@type': 'PostalAddress', addressLocality: 'الرياض', addressCountry: 'SA' },
          knowsAbout: ['التحكيم في منازعات الإنشاءات', 'مطالبات التأخير وتمديد المدة', 'عقود المقاولات', 'الغرامات والشرط الجزائي'],
        }) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[60] focus:border-2 focus:border-ink focus:bg-paper focus:px-4 focus:py-2 focus:text-[13px]">تجاوز إلى المحتوى</a>
        <div className="vlines" aria-hidden="true"><div className="frame"><div className="grid h-full grid-cols-4 md:grid-cols-12">{Array.from({ length: 12 }).map((_, i) => <span key={i} className={i >= 4 ? 'hidden md:block' : ''} />)}</div></div></div>
        <RoleProvider>
          <Header />
          <div className="fawaz-demo-ribbon" role="note">نسخة عرض تجريبية · تُعتمد بيانات المكتب والفريق والعناوين ووسائل التواصل قبل الاستخدام التجاري.</div>
          <main id="main" className="relative z-10">{children}</main>
          <Footer />
          <WhatsAppFab />
        </RoleProvider>
        <RevealEngine />
      </body>
    </html>
  );
}

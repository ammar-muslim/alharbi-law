import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppFab from '../components/WhatsAppFab';
import { site } from '../lib/site';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#111111' };

export const metadata = {
  title: { default: `${site.full} | ${site.line}`, template: `%s | ${site.name}` },
  description: site.intro,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600&family=Tajawal:wght@300;400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}

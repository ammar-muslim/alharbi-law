'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function RevealEngine() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('reveal-armed');
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 }
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add('in');
      else io.observe(el);
    });
    let raf = 0;
    const px = Array.from(document.querySelectorAll('[data-parallax]'));
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        for (const el of px) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
          const mid = r.top + r.height / 2 - window.innerHeight / 2;
          const amount = Number(el.dataset.parallax) || 10;
          el.style.transform = `translate3d(0, ${(-mid * amount) / 100}px, 0)`;
        }
      });
    };
    if (px.length) {
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}

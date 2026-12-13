'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function RevealEngine() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('reveal-armed');
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    const px = Array.from(document.querySelectorAll('[data-parallax]'));
    const cleanups = [];
    const showAll = () => els.forEach((el) => el.classList.add('in'));
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      showAll();
    } else {
      const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }), { rootMargin: '220px 0px 220px 0px', threshold: 0.01 });
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 220 && rect.bottom > -220) el.classList.add('in');
        else io.observe(el);
      });
      const safety = window.setTimeout(showAll, 2200);
      cleanups.push(() => { io.disconnect(); window.clearTimeout(safety); });
    }

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        for (const el of px) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -200 || rect.top > window.innerHeight + 200) continue;
          const amount = Number(el.dataset.parallax) || 10;
          el.style.transform = `translate3d(0, ${(-((rect.top + rect.height / 2) - window.innerHeight / 2) * amount) / 100}px, 0)`;
        }
      });
    };
    if (px.length && !reduce) {
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (raf) cancelAnimationFrame(raf);
      });
    }
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);

  return null;
}
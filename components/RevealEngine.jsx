'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export default function RevealEngine(){
 const pathname=usePathname();
 useEffect(()=>{
  const root=document.documentElement;
  let raf=0;
  const updateProgress=()=>{
   if(raf)return;
   raf=window.requestAnimationFrame(()=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const progress=max>0?window.scrollY/max:0;
    root.style.setProperty('--fawaz-scroll',String(progress));
    raf=0;
   });
  };
  updateProgress();
  window.addEventListener('scroll',updateProgress,{passive:true});
  window.addEventListener('resize',updateProgress);
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const hero=document.querySelector('.fawaz-home-hero');
  const finePointer=window.matchMedia?.('(pointer: fine)').matches;
  const onHeroPointer=(event)=>{
   if(!hero)return;
   const rect=hero.getBoundingClientRect();
   root.style.setProperty('--fawaz-pointer-x',`${event.clientX-rect.left}px`);
   root.style.setProperty('--fawaz-pointer-y',`${event.clientY-rect.top}px`);
  };
  const resetHeroPointer=()=>{
   root.style.setProperty('--fawaz-pointer-x','50%');
   root.style.setProperty('--fawaz-pointer-y','50%');
  };
  if(!reduce&&finePointer&&hero){hero.addEventListener('pointermove',onHeroPointer,{passive:true});hero.addEventListener('pointerleave',resetHeroPointer,{passive:true});}
  const removeHeroPointer=()=>{if(hero){hero.removeEventListener('pointermove',onHeroPointer);hero.removeEventListener('pointerleave',resetHeroPointer);}};
  const targets=new Set();
  document.querySelectorAll('[data-reveal]').forEach(el=>targets.add(el));
  document.querySelectorAll('main > section:not(:first-child) .frame > *').forEach(el=>{if(!el.closest('[data-reveal]'))targets.add(el)});
  document.querySelectorAll('footer .frame > .grid > *').forEach(el=>targets.add(el));
  const nodes=[...targets];root.classList.add('fawaz-motion-ready');nodes.forEach(el=>el.classList.add('fawaz-motion-item'));
  if(reduce||!('IntersectionObserver'in window)){nodes.forEach(el=>el.classList.add('fawaz-visible','in'));document.querySelectorAll('main > section:not(:first-child)').forEach(el=>el.classList.add('fawaz-visible'));return()=>{window.removeEventListener('scroll',updateProgress);window.removeEventListener('resize',updateProgress);if(raf)window.cancelAnimationFrame(raf);removeHeroPointer()}}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;entry.target.classList.remove('fawaz-pending');entry.target.classList.add('fawaz-visible','in');observer.unobserve(entry.target)}),{rootMargin:'0px 0px -8% 0px',threshold:.04});
  nodes.forEach(el=>{const rect=el.getBoundingClientRect();if(rect.top<window.innerHeight*.92&&rect.bottom>0)el.classList.add('fawaz-visible','in');else{el.classList.add('fawaz-pending');observer.observe(el)}});
  const sections=[...document.querySelectorAll('main > section:not(:first-child)')];
  const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;entry.target.classList.add('fawaz-visible');sectionObserver.unobserve(entry.target)}),{rootMargin:'0px 0px -10% 0px',threshold:.02});
  sections.forEach(section=>{if(section.getBoundingClientRect().top<window.innerHeight*.9)section.classList.add('fawaz-visible');else sectionObserver.observe(section)});
  const safety=window.setTimeout(()=>{nodes.forEach(el=>el.classList.add('fawaz-visible','in'));sections.forEach(el=>el.classList.add('fawaz-visible'))},5000);
  return()=>{observer.disconnect();sectionObserver.disconnect();window.clearTimeout(safety);window.removeEventListener('scroll',updateProgress);window.removeEventListener('resize',updateProgress);if(raf)window.cancelAnimationFrame(raf);removeHeroPointer()};
 },[pathname]);
 return null;
}
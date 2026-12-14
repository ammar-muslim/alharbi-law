'use client';
import {useEffect,useState} from 'react';
const steps=[
 {n:'01',tag:'READ THE FACTS',title:'نبدأ من الوقائع.',copy:'نجمع صورة واضحة عن المشروع والأطراف والعقد والحدث الذي بدأ منه الخلاف.',left:'العقد والملاحق',right:'المراسلات والتواريخ',result:'خط زمني موحّد',tone:'facts'},
 {n:'02',tag:'CONNECT THE EVIDENCE',title:'نربط كل قول بدليله.',copy:'تتحول المستندات المتفرقة إلى صورة مترابطة؛ ما ثبت، وما يحتاج إلى استكمال، وما لا يكفي وحده.',left:'الادعاء',right:'المستند',result:'حجة قابلة للفحص',tone:'evidence'},
 {n:'03',tag:'MAP THE OPTIONS',title:'نرى المسارات قبل اختيارها.',copy:'نقارن الخيارات الإجرائية والتعاقدية، ونوضح أثر كل مسار ومخاطره وحدوده.',left:'المسار التعاقدي',right:'المسار النظامي',result:'قرار على أساس واضح',tone:'options'},
 {n:'04',tag:'DEFINE THE NEXT MOVE',title:'ثم نحدد الخطوة التالية.',copy:'يتضح نطاق العمل والمخرجات المطلوبة وما يلزم قبل اتخاذ أي إجراء أو التزام.',left:'نطاق محدد',right:'خطوة محسوبة',result:'خطة عمل مفهومة',tone:'decision'},
];
export default function ScrollNarrative(){
 const[active,setActive]=useState(0);
 useEffect(()=>{
  const nodes=[...document.querySelectorAll('[data-fawaz-story-step]')];
  if(!nodes.length||!('IntersectionObserver'in window))return;
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setActive(Number(entry.target.dataset.fawazStoryStep))}),{rootMargin:'-38% 0px -38% 0px',threshold:0});
  nodes.forEach(node=>observer.observe(node));
  if(reduce)setActive(0);
  return()=>observer.disconnect();
 },[]);
 const item=steps[active];
 return <section className="fawaz-story" aria-label="رحلة فحص النزاع">
  <div className="frame fawaz-story-head"><div><span className="fawaz-story-kicker">THE CASE JOURNEY / رحلة الملف</span><h2 className="d2">من ملف متفرق<br/><em>إلى قرار أوضح.</em></h2></div><p>مرّر لتتابع كيف تتحول الوقائع والمستندات إلى مسار عمل مفهوم. كل مرحلة تكشف طبقة جديدة من الصورة.</p></div>
  <div className="frame fawaz-story-layout">
   <div className="fawaz-story-stage" aria-live="polite">
    <div className="fawaz-story-stage-top"><span>CASE STUDY / METHOD</span><span>{item.n} — 04</span></div>
    <div className={'fawaz-story-art tone-'+item.tone} key={item.n}>
     <div className="fawaz-story-orbit orbit-a"/><div className="fawaz-story-orbit orbit-b"/>
     <div className="fawaz-story-piece piece-left"><small>INPUT / A</small><b>{item.left}</b></div>
     <div className="fawaz-story-piece piece-right"><small>INPUT / B</small><b>{item.right}</b></div>
     <div className="fawaz-story-core"><span>الفواز</span><b>{item.n}</b></div>
     <div className="fawaz-story-merge"><i/><span>{item.result}</span><i/></div>
    </div>
    <div className="fawaz-story-stage-foot"><span>FACTS → EVIDENCE → OPTIONS → ACTION</span><span>AL FAWWAZ / METHOD</span></div>
   </div>
   <div className="fawaz-story-steps">
    {steps.map((step,i)=><article key={step.n} data-fawaz-story-step={i} className={'fawaz-story-step '+(active===i?'is-active':'')}>
     <span className="fawaz-story-step-no">{step.n}</span><div><small>{step.tag}</small><h3>{step.title}</h3><p>{step.copy}</p></div><span className="fawaz-story-step-arrow">↗</span>
    </article>)}
   </div>
  </div>
 </section>
}
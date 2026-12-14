'use client';
import {useEffect,useState} from 'react';
const steps=[
 {n:'01',tag:'READ THE FACTS',title:'نبدأ من الوقائع.',copy:'نجمع صورة واضحة عن المشروع والأطراف والعقد والحدث الذي بدأ منه الخلاف.',result:'خط زمني موحّد',image:'https://images.pexels.com/photos/9750629/pexels-photo-9750629.jpeg?auto=compress&w=1260&h=750&dpr=1',alt:'اجتماع عمل في دبي بين رجال بزي تقليدي لمناقشة الأعمال'},
 {n:'02',tag:'CONNECT THE EVIDENCE',title:'نربط كل قول بدليله.',copy:'نراجع العقود والمراسلات ومحاضر الاجتماعات وسجلات المشروع، ونميز بين ما تثبته المستندات وما يحتاج إلى استكمال.',result:'مستندات مترابطة',image:'https://images.pexels.com/photos/6285077/pexels-photo-6285077.jpeg?auto=compress&w=1260&h=750&dpr=1',alt:'مختص خليجي يعمل على مستندات وحاسوب محمول'},
 {n:'03',tag:'MAP THE OPTIONS',title:'نقارن المسارات قبل اختيارها.',copy:'نوضح الخيارات التعاقدية والإجرائية، ونقارن أثر كل مسار ومخاطره وحدوده قبل اتخاذ القرار.',result:'خيارات واضحة للمقارنة',image:'https://images.pexels.com/photos/6699289/pexels-photo-6699289.jpeg?auto=compress&w=1260&h=750&dpr=1',alt:'رجلان يناقشان مستندات عمل في مقهى'},
 {n:'04',tag:'DEFINE THE NEXT MOVE',title:'نحدد الخطوة التالية.',copy:'يتضح نطاق العمل والمخرجات المطلوبة والمسؤوليات وما يلزم قبل اتخاذ أي إجراء أو التزام.',result:'خطة عمل محددة',image:'https://images.pexels.com/photos/7964414/pexels-photo-7964414.jpeg?auto=compress&w=1260&h=750&dpr=1',alt:'مختص يراجع مستندات خلال اجتماع مكتبي'},
];
export default function ScrollNarrative(){
 const[active,setActive]=useState(0);
 useEffect(()=>{
  const nodes=[...document.querySelectorAll('[data-fawaz-story-step]')];
  if(!nodes.length)return;
  let raf=0;
  const update=()=>{
   raf=0;
   const target=window.innerHeight*.46;
   let nearest=0,best=Infinity;
   nodes.forEach((node,index)=>{
    const rect=node.getBoundingClientRect();
    const center=rect.top+rect.height*.42;
    const distance=Math.abs(center-target);
    if(distance<best){best=distance;nearest=index;}
   });
   setActive(current=>current===nearest?current:nearest);
  };
  const onScroll=()=>{if(!raf)raf=window.requestAnimationFrame(update)};
  update();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)window.cancelAnimationFrame(raf)};
 },[]);
 const item=steps[active];
 return <section className="fawaz-story" aria-label="رحلة فحص النزاع">
  <div className="frame fawaz-story-head"><div><span className="fawaz-story-kicker">THE CASE JOURNEY / رحلة الملف</span><h2 className="d2">من ملف متفرق<br/><em>إلى قرار أوضح.</em></h2></div><p>مرّر بين المراحل لتشاهد كيف تتحول الوقائع والمستندات إلى خيارات عملية، مع صورة مختلفة لكل مرحلة.</p></div>
  <div className="frame fawaz-story-layout">
   <div className="fawaz-story-stage" aria-live="polite">
    <div className="fawaz-story-stage-top"><span>CASE REVIEW / METHOD</span><span>{item.n} — 04</span></div>
    <div className="fawaz-story-photo" key={item.n}>
     <img src={item.image} alt={item.alt} loading="lazy"/>
     <div className="fawaz-story-photo-shade"/>
     <div className="fawaz-story-photo-caption"><span>{item.tag}</span><b>{item.result}</b></div>
     <span className="fawaz-story-photo-index">{item.n}</span>
    </div>
    <div className="fawaz-story-stage-foot"><span>FACTS → EVIDENCE → OPTIONS → ACTION</span><span>AL FAWWAZ / METHOD</span></div>
   </div>
   <div className="fawaz-story-steps">
    {steps.map((step,i)=><article key={step.n} data-fawaz-story-step={i} className={'fawaz-story-step '+(active===i?'is-active':'')} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} tabIndex={0}>
     <span className="fawaz-story-step-no">{step.n}</span><div><small>{step.tag}</small><h3>{step.title}</h3><p>{step.copy}</p></div><span className="fawaz-story-step-arrow">↗</span>
    </article>)}
   </div>
  </div>
 </section>
}

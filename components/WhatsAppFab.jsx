'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import {site,WA_MESSAGE} from '../lib/site';

const prompts=[
 {label:'استفسار أولي',text:WA_MESSAGE},
 {label:'نزاع إنشائي',text:'السلام عليكم، لدي نزاع مرتبط بمشروع إنشائي وأرغب في معرفة المستندات اللازمة للفحص الأولي.'},
 {label:'مراجعة عقد',text:'السلام عليكم، أرغب في الاستفسار عن مراجعة عقد مقاولات أو مستندات تعاقدية.'},
 {label:'مطالبة مالية',text:'السلام عليكم، لدي استفسار بشأن مطالبة مالية أو مستحقات في مشروع إنشائي.'},
];
function ChatPreview({id,onClose,selected,onSelect}) {
 const href=site.whatsapp.split('?')[0]+'?text='+encodeURIComponent(prompts[selected].text);
 return <section id={id} role="dialog" aria-label="خيارات التواصل عبر واتساب" className="fawaz-wa-card">
  <header className="fawaz-wa-head"><span className="fawaz-wa-symbol" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M7 25V13.5C7 8.8 10.8 5 15.5 5h1C21.2 5 25 8.8 25 13.5V25M11 25v-9.5a5 5 0 0 1 5-5h0a5 5 0 0 1 5 5V25M5 27h22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg></span><span className="fawaz-wa-heading"><b>مكتب الفواز</b><small>اختر موضوع رسالتك</small></span><span className="fawaz-wa-status">متاح للتواصل</span><button type="button" onClick={onClose} aria-label="إغلاق">×</button></header>
  <div className="fawaz-wa-body"><p className="fawaz-wa-kicker">كيف يمكننا مساعدتك؟</p>
   <div className="fawaz-wa-options">{prompts.map((item,i)=><button key={item.label} type="button" className={selected===i?'is-selected':''} onClick={()=>onSelect(i)}><span>0{i+1}</span>{item.label}<i>↗</i></button>)}</div>
   <div className="fawaz-wa-preview"><small>معاينة الرسالة</small><p>{prompts[selected].text}</p><span>لن تُرسل الرسالة إلا بعد انتقالك إلى واتساب والضغط على إرسال.</span></div>
   <a className="fawaz-wa-send" href={href} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-12 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M8.5 9.2c.3 2.8 2.1 4.8 4.9 5.3"/></svg> متابعة إلى واتساب <b>↗</b></a>
  </div>
 </section>
}
export default function WhatsAppFab(){
 const pathname=usePathname()||'';const id=useId();const widgetRef=useRef(null);const[open,setOpen]=useState(false);const[selected,setSelected]=useState(0);
 useEffect(()=>{if(!open)return;const onKey=e=>{if(e.key==='Escape')setOpen(false)};const onPointerDown=e=>{if(widgetRef.current&&!widgetRef.current.contains(e.target))setOpen(false)};window.addEventListener('keydown',onKey);document.addEventListener('pointerdown',onPointerDown);return()=>{window.removeEventListener('keydown',onKey);document.removeEventListener('pointerdown',onPointerDown)}},[open]);
 if(pathname.replace(/\/$/,'').endsWith('/contact'))return null;
 const closeOnBlur=e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)};
 return <div ref={widgetRef} className="fawaz-wa-widget" onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)} onFocus={()=>setOpen(true)} onBlur={closeOnBlur}>
  <div className={'fawaz-wa-popover '+(open?'is-open':'')} aria-hidden={!open}><ChatPreview id={id} onClose={()=>setOpen(false)} selected={selected} onSelect={setSelected}/></div>
  <button type="button" className="fawaz-wa-trigger" aria-label="اختيار رسالة واتساب" aria-haspopup="dialog" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(v=>!v)}>
   <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M26.5 15.5a10.5 10.5 0 0 1-15.4 9.3L5 27l2-5.8a10.5 10.5 0 1 1 19.5-5.7Z"/><path d="M11.1 11.1c.4-.8.8-.8 1.3-.8h.5c.3 0 .5.1.7.5l1 2.3c.2.3.1.6-.1.8l-.8.9c-.2.2-.2.5 0 .8.6 1.1 1.8 2.2 3.1 2.8.3.2.6.1.8-.1l1-1.1c.2-.2.5-.3.8-.1l2.3 1.1c.4.2.5.4.5.7 0 .7-.4 1.5-1 1.9"/></svg><span>واتساب</span><i aria-hidden="true">+</i>
  </button>
 </div>
}
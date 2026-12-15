import Link from 'next/link';

export const metadata = {
  alternates: { canonical: 'https://ammar-muslim.github.io/alharbi-law/about/' },
  title: 'منهج المكتب',
  description: 'كيف يُفحص النزاع الإنشائي، وما الذي يسبق قبول الملف أو تقديم الرأي القانوني.',
};

const principles = [
  ['١', 'فهم الوقائع قبل إبداء الرأي', 'نبدأ بتحديد أطراف المشروع، والعقد الذي يحكم العلاقة، والحدث محل الخلاف، والتواريخ المرتبطة به.'],
  ['٢', 'ربط كل ادعاء بمستنده', 'تُراجع المراسلات ومحاضر الاجتماعات والإشعارات والبرنامج الزمني، ويُوضح ما هو ثابت وما يحتاج إلى دليل إضافي.'],
  ['٣', 'تحديد نطاق العمل بوضوح', 'إذا كانت المسألة ضمن نطاق التخصص، يُكتب ما سيُنجز وما لا يشمله العمل والمدة والأتعاب قبل البدء.'],
  ['٤', 'عدم الوعد بنتيجة', 'الرأي المهني يوضح الخيارات والمخاطر والقيود، ولا يضمن حكمًا أو تسوية أو قبول مطالبة.'],
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="frame py-9 md:py-12">
          <p className="mono text-ink/60"><Link href="/" className="ulink">الرئيسية</Link> / منهج المكتب</p>
          <p className="mono mt-8 text-accent">THE APPROACH / طريقة العمل</p>
          <h1 className="d1 mt-5 max-w-4xl">ملف واضح يبدأ من <span className="text-accent">وقائع قابلة للفحص</span>.</h1>
          <p className="lead mt-6 max-w-2xl">
            يتركز نطاق العمل على التحكيم ومنازعات الإنشاءات ومطالبات المشاريع ومراجعة عقودها. لا يبدأ التقييم من حجم المطالبة أو وصف النزاع، بل من العقد والوقائع والمستندات المتاحة.
          </p>
        </div>
      </section>

      <section className="border-b border-ink/20 py-10 md:py-14">
        <div className="frame grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="mono text-accent">FILE OVERSIGHT / إدارة الملف</p>
            <h2 className="d2 mt-4">مسؤولية واضحة عن كل تكليف</h2>
            <p className="mt-3 text-[13px] text-ink/60">إدارة الملف والمراجعة القانونية</p>
            <figure className="fawaz-about-portrait"><img src="https://images.pexels.com/photos/7129583/pexels-photo-7129583.jpeg?auto=compress&amp;w=1260&amp;h=750&amp;dpr=1" alt="رجل من الشرق الأوسط بزي تقليدي أبيض يقف داخل مكان مغلق" loading="lazy" /><figcaption>مشهد عمل مهني</figcaption></figure>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-[14px] leading-[2] text-ink/75">
              يتولى المحامي المسؤول فهم المسألة ومراجعة العقد والمستندات المتاحة وتحديد نطاق العمل. وقد تُطلب مراجعة فنية أو بحثية عند الحاجة، مع بقاء التواصل القانوني ومسؤولية التكليف واضحة للعميل.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="frame">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="mono text-ink/58">WHAT MATTERS / ما الذي يهم؟</p>
              <h2 className="d2 mt-4 max-w-xl">لا نبدأ من النتيجة التي تتمناها، بل من الدليل المتاح.</h2>
              <p className="mt-5 max-w-xl text-[14px] leading-[2] text-ink/70">
                قد تكون المطالبة كبيرة لكن مستنداتها محدودة، وقد يكون الخلاف صغيرًا لكن أثره التعاقدي مهم. لذلك يسبق أي اقتراح فحصٌ أولي للوقائع والاختصاص والمواعيد.
              </p>
            </div>
            <div className="lg:col-span-7 border-t-2 border-ink">
              {principles.map(([n, title, body]) => (
                <article key={n} className="grid grid-cols-12 gap-4 border-b border-ink/20 py-6" data-reveal>
                  <span className="giant col-span-2 !text-[clamp(1.2rem,1.8vw,1.6rem)] sm:col-span-1">{n}</span>
                  <div className="col-span-10 sm:col-span-11">
                    <h2 className="text-[16px] font-semibold">{title}</h2>
                    <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.95] text-ink/70">{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink py-12 md:py-16">
        <div className="frame grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mono text-accent">SCOPE / نطاق العمل</p>
            <h2 className="d2 mt-4">أين يمكن أن نساعد؟</h2>
          </div>
          <div className="lg:col-span-7 grid gap-0 border-t-2 border-ink">
            {[
              ['التحكيم', 'فحص اتفاق التحكيم، وبناء المطالبات والردود، ومتابعة الإجراءات ذات الصلة.'],
              ['مطالبات المشاريع', 'مراجعة التأخير وتمديد المدة والأعمال الإضافية والمستحقات وفق العقد والسجل.'],
              ['العقود', 'مراجعة عقود المقاولات والتوريد والاستشارات وملاحقها وتوزيع المخاطر فيها.'],
              ['الغرامات والجزاءات', 'فحص أساس الغرامة ومدتها وسقفها والإشعارات والوقائع المؤثرة فيها.'],
            ].map(([t, d]) => (
              <div key={t} className="border-b border-ink/20 py-5">
                <h3 className="text-[15px] font-semibold">{t}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.9] text-ink/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-ink bg-ink text-paper">
        <div className="frame flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mono text-paper/60">NEXT STEP / الخطوة التالية</p>
            <h2 className="d3 mt-3">صف المسألة، وسنوضح لك ما يلزم لفحصها.</h2>
          </div>
          <Link href="/contact" className="btn btn-inverse">ابدأ التواصل</Link>
        </div>
      </section>
    </>
  );
}

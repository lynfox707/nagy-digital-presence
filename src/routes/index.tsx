import { createFileRoute, Link } from "@tanstack/react-router";
import { WA, pageHead } from "@/components/site/SiteChrome";
import { Counter, useReveal } from "@/components/site/Reveal";
import { AuditEthicsGuide } from "@/components/site/AuditEthicsGuide";
import { AuditReadinessDiagnostic } from "@/components/site/AuditDiagnostic";
import { LeadershipStats } from "@/components/site/LeadershipStats";
import photo from "@/assets/nagy-photo.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => {
    const h = pageHead(
      "مدير إداري وتطوير مؤسسي | الرقابة المالية والتشغيلية",
      "ناجي رزق ناجي يعمل على تشخيص الواقع الإداري والتشغيلي، وتنظيم المسؤوليات والإجراءات، وتطوير نظم المتابعة والرقابة، مع توظيف أدوات الذكاء الاصطناعي في التحليل والتحقق ومراجعة المعلومات مع بقاء الحكم والمسؤولية النهائية بشرية.",
    );
    return {
      ...h,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "ناجي رزق ناجي — الرقابة الإدارية وتطوير الأنظمة التشغيلية",
            telephone: "+201103438738",
            email: "nagyelraey@gmail.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "العجمي، الإسكندرية",
              addressCountry: "EG",
            },
            areaServed: "EG",
            founder: { "@type": "Person", name: "ناجي رزق ناجي", jobTitle: "مدير إداري وتطوير مؤسسي | رقابة مالية وتشغيلية" },
          }),
        },
      ],
    };
  },
  component: Home,
});

const problems = [
  "المصروفات غير المنضبطة",
  "فروق المخزون",
  "تداخل الصلاحيات",
  "ضعف التقارير الإدارية",
  "عدم وضوح المسؤوليات",
  "صعوبة متابعة الفروع والمواقع",
  "ضعف الإجراءات الداخلية",
  "عدم الاستفادة من النظام المحاسبي",
];

const services = [
  ["التشخيص الإداري والمالي", "مراجعة الوضع الحالي وتحديد نقاط التسرب والمخاطر ومناطق التحسين."],
  ["بناء نظام الرقابة الداخلية", "تطوير الصلاحيات والإجراءات والدورات المستندية ونقاط الرقابة."],
  ["مراجعة المصروفات والمخزون", "تحليل المصروفات والفروقات والهدر وتحديد أسباب الانحراف."],
  ["تطوير الأنظمة والتقارير الإدارية", "تحويل البيانات المحاسبية والتشغيلية إلى معلومات تساعد الإدارة في اتخاذ القرار."],
  ["إعادة تنظيم العمليات", "تحديد المسؤوليات والصلاحيات وتحسين سير العمل وتقليل التداخل."],
  ["تطوير الأنظمة الرقمية وERP", "تحليل الاحتياجات وتصميم المتطلبات وتحسين الأنظمة الحالية، والاستعداد للتحول إلى ERP عند الحاجة."],
  ["تحليل البيانات وبناء المؤشرات", "تحويل البيانات المالية والتشغيلية إلى مؤشرات متابعة وإنذار تساعد الإدارة على فهم الواقع وتحديد الأولويات."],
  ["التحقق الرقمي وسلامة المعلومات", "مراجعة اتساق التقارير والمخرجات الرقمية، وفحص مؤشرات التلاعب أو التزييف دون إصدار اتهامات غير مدعومة بالأدلة."],
];

const outcomes = [
  "خريطة بالمشكلات الرئيسية",
  "تحديد نقاط الهدر والمخاطر",
  "تقييم الإجراءات الحالية",
  "تحديد الصلاحيات المتداخلة",
  "تحديد أولويات الإصلاح",
  "خطة عمل عملية",
  "مؤشرات متابعة واضحة",
];

const steps = [
  ["التشخيص", "فهم النشاط والمشكلة والوضع الحالي."],
  ["التحليل", "تحليل البيانات والإجراءات والمصروفات والموارد."],
  ["تصميم الحل", "وضع التوصيات والإجراءات ونقاط الرقابة."],
  ["التنفيذ", "تحويل التوصيات إلى إجراءات وأنظمة قابلة للتطبيق."],
  ["المتابعة", "قياس النتائج ومراجعة الانحرافات والتحسين المستمر."],
];

const cases = [
  {
    t: "إعادة بناء التنظيم الإداري والمالي في منشأة طبية",
    c: "غياب مستويات إشرافية واضحة، وضعف توثيق المتابعة، وفجوات أساسية في الوظيفة المحاسبية وسجلات الأصول.",
    a: "إنشاء وتفعيل إشراف للتمريض والاستقبال والنظافة، وتطوير التقارير، وتشخيص الفجوات، ووضع خطة للمعالجة والتطوير والبحث عن محاسب مختص.",
    r: "تفعيل المتابعة الإشرافية وتحويل الملاحظات الشفهية إلى تقارير مكتوبة. أما إعادة هيكلة التكلفة والخدمات والمرتبات فظلت في مرحلة الإعداد ولم تعتمد.",
  },
  {
    t: "الرقابة على المواقع الإنشائية",
    c: "ثلاثة مواقع إنشائية كبرى، ومصروفات وموارد تحتاج إلى رقابة ميدانية.",
    a: "متابعة المواقع الثلاثة، ومراجعة المصروفات والموارد، والتدقيق الميداني، ومعالجة صور الهدر المالي والإداري.",
    r: "350,000 جنيه قيمة أموال ومنافع تم كشفها وضبطها واستردادها لصالح الشركة بجهد شخصي، مع مراجعة مصروفات المواقع.",
    hi: true,
  },
  {
    t: "تطوير المتابعة الإقليمية",
    c: "تنفيذ الخطط يحتاج إلى ربط بين رؤية الإدارة العليا والتنفيذ على الأرض.",
    a: "متابعة تنفيذ الخطط، والتنسيق بين الإدارة والتنفيذ، وتدريب الكوادر، ومعالجة المشكلات التشغيلية.",
    r: "التدرج المهني من متدرب إلى مدير إقليمي، والمساهمة في تأسيس كيان منبثق بعروض تنفيذية.",
  },
  {
    t: "تأسيس وإدارة مشروع تجاري",
    c: "مشروع جديد يحتاج إلى تنظيم موارده وسير عمله اليومي.",
    a: "تأسيس المشروع وإدارة عملياته، ومتابعة الموارد والمهام اليومية، والإشراف على سير العمل.",
    r: "إدارة العمليات التجارية بشكل مباشر حتى توقف المشروع.",
  },
];

const when = [
  "عندما تزيد المصروفات دون تفسير واضح.",
  "عندما توجد فروقات متكررة في المخزون.",
  "عندما تكبر الشركة ولا تعود الإدارة قادرة على متابعة التفاصيل.",
  "عندما تتداخل المسؤوليات والصلاحيات.",
  "عندما تكون التقارير موجودة ولكنها لا تساعد في اتخاذ القرار.",
  "عندما يكون لديك نظام محاسبي لكنك لا تحصل منه على المعلومات المطلوبة.",
  "عندما تريد تنظيم الشركة قبل التوسع.",
  "عندما تفكر في التحول إلى نظام ERP.",
];

const sectors = ["الإنشاءات", "التجارة", "التصنيع", "التجزئة", "المطاعم", "المنشآت الطبية"];

const why = [
  ["خبرة عملية", "التركيز على الواقع وليس النظريات فقط."],
  ["منهجية واضحة", "تشخيص ثم تحليل ثم تنفيذ ثم متابعة."],
  ["تركيز على الأرقام", "ربط الإدارة بالنتائج المالية والتشغيلية."],
  ["حلول قابلة للتطبيق", "توصيات قابلة للتنفيذ داخل المنشأة."],
  ["نظرة متكاملة", "ربط الإدارة والمحاسبة والرقابة والتشغيل والتقنية."],
];

const pad = (i: number) => String(i + 1).padStart(2, "0");

function Home() {
  const ref = useReveal();
  return (
    <div ref={ref} className="home">
      <section className="hero hx" aria-labelledby="h-title">
        <div className="wrap">
          <div>
            <p className="tag">ناجي رزق ناجي · مدير إداري وتطوير مؤسسي | رقابة مالية وتشغيلية</p>
            <h1 id="h-title">من واقع المنشأة إلى نظام إداري ورقابي أكثر وضوحًا.</h1>
            <p className="lead">
              أعمل على تشخيص الواقع، وتنظيم المسؤوليات والإجراءات، وتطوير المتابعة والرقابة، وربط المعلومات بالقرار — مع التمييز الواضح بين ما تحقق وما لا يزال قيد التطوير.
            </p>
            <div className="acts">
              <Link className="btn btn-gold" to="/contact">احجز جلسة تشخيص</Link>
              <Link className="btn btn-ghost" to="/about">تعرّف على الخبرة</Link>
            </div>
          </div>
          <div className="photo-ring">
            <svg viewBox="0 0 340 340" aria-hidden="true">
              <circle cx="170" cy="170" r="160" fill="none" stroke="var(--gold)" strokeOpacity=".3" strokeDasharray="3 7" />
              <circle cx="10" cy="170" r="5" fill="var(--gold)" />
              <circle cx="330" cy="170" r="5" fill="var(--gold)" />
              <circle cx="170" cy="10" r="5" fill="var(--gold)" />
              <circle cx="57" cy="283" r="6" fill="var(--teal)" />
            </svg>
            <img src={photo.url} alt="ناجي رزق ناجي، مدير إداري وتطوير مؤسسي | رقابة مالية وتشغيلية" width={340} height={340} fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="stats" aria-label="أرقام من واقع الخبرة">
        <div className="wrap">
          <ul>
            <li><Counter to={20} prefix="+" /><span>سنة خبرة عملية</span></li>
            <li><b><Counter to={350} /> <small>ألف جنيه</small></b><span>قيمة أموال ومنافع تم كشفها وضبطها واستردادها لصالح الشركة</span></li>
            <li><Counter to={3} /><span>مواقع إنشائية كبرى تحت الرقابة الميدانية</span></li>
            <li><Counter to={12} /><span>مجال خبرة ميدانية</span></li>
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-prob">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">التشخيص يبدأ من هنا</p>
            <h2 id="h-prob">هل تواجه إحدى هذه المشكلات؟</h2>
          </div>
          <ul className="probs" data-reveal>
            {problems.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <p className="punch" data-reveal>
            المشكلة ليست دائماً في الأرقام… <span>أحياناً تكون في النظام الذي ينتج هذه الأرقام.</span>
          </p>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="h-svc">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">الخدمات</p>
            <h2 id="h-svc">كيف أساعد منشأتك؟</h2>
          </div>
          <div className="svc" data-reveal>
            {services.map(([t, d], i) => (
              <article className="card" key={t}>
                <span className="num">{pad(i)}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-out">
        <div className="wrap out">
          <div data-reveal>
            <p className="eyebrow">النتيجة، لا مجرد جلسة</p>
            <h2 id="h-out">ماذا تحصل عليه بعد التشخيص؟</h2>
            <p className="muted">تخرج من التشخيص بصورة واضحة لما يحدث داخل منشأتك، وبخطة تعرف من أين تبدأ بها.</p>
            <p style={{ marginTop: 22 }}><Link className="btn btn-ink" to="/contact">احجز جلسة تشخيص</Link></p>
          </div>
          <ul className="checks" data-reveal>
            {outcomes.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="h-proc">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">منهجية العمل</p>
            <h2 id="h-proc">الرقابة التي تطوّر العمل، لا التي تعطّله</h2>
          </div>
          <ol className="proc" data-reveal>
            {steps.map(([t, d], i) => (
              <li key={t}><span className="num">{pad(i)}</span><b>{t}</b><span>{d}</span></li>
            ))}
          </ol>
          <p style={{ marginTop: 22 }}><Link className="link-ink" to="/approach">تفاصيل المنهجية ←</Link></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-cases">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">دراسات الحالة (Case Studies)</p>
            <h2 id="h-cases">نتائج حقيقية من واقع العمل</h2>
          </div>
          <div className="cases" data-reveal>
            {cases.map((c) => (
              <article className={`case${c.hi ? " hi" : ""}`} key={c.t}>
                <h3>{c.t}</h3>
                <dl>
                  <dt>التحدي</dt><dd>{c.c}</dd>
                  <dt>الإجراء</dt><dd>{c.a}</dd>
                  <dt>النتيجة</dt><dd className="res">{c.r}</dd>
                </dl>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 22 }}><Link className="btn btn-ink" to="/cases">عرض دراسات الحالة</Link></p>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="h-when">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">لمن هذه الخدمات؟</p>
            <h2 id="h-when">متى تحتاج إلى هذا النوع من الخبرة؟</h2>
          </div>
          <ul className="when" data-reveal>
            {when.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>
      </section>

      <section className="sec" id="sectors" aria-labelledby="h-sec">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">القطاعات</p>
            <h2 id="h-sec">خبرة فعلية في أكثر من نشاط</h2>
          </div>
          <ul className="sectors" data-reveal>
            {sectors.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      <section className="sec aiband" aria-labelledby="h-ai">
        <div className="wrap ai2" data-reveal>
          <div>
            <p className="eyebrow">الذكاء الاصطناعي والرقابة في العصر الرقمي</p>
            <h2 id="h-ai">بناء القيمة… وحماية الحقيقة.</h2>
            <p>أتعامل مع الذكاء الاصطناعي في مسارين مهنيين منفصلين: توظيفه في التحليل والتطوير وبناء مؤشرات الأداء، ومراجعة المحتوى والمخرجات الرقمية للتحقق من اتساقها ومصادرها ورصد مؤشرات التزييف أو التلاعب.</p>
            <ol style={{ marginTop: 18, paddingInlineStart: 20, display: "grid", gap: 10, maxWidth: "62ch", color: "var(--on-navy-muted)" }}>
              <li><strong>الإنجاز والتطوير:</strong> تحليل البيانات، واختبار الفرضيات، وبناء مؤشرات المتابعة والإنذار المبكر، ودعم القرارات.</li>
              <li><strong>سلامة المعلومات:</strong> مقارنة التقارير الصادرة عن الإدارات المختلفة، وفحص التناقضات والتغييرات ومصادر المعلومات.</li>
              <li><strong>مراجعة الذكاء الاصطناعي نفسه:</strong> اختبار المخرجات والادعاءات والمراجع، وعدم اعتماد نتيجة لمجرد أن نموذجًا أنتجها.</li>
              <li><strong>التحقق البشري:</strong> الرجوع إلى المستندات الأصلية والواقع قبل اعتماد أي استنتاج؛ فمؤشر الاشتباه ليس إثباتًا للغش.</li>
            </ol>
            <p style={{ marginTop: 18 }}>التقنية توسّع الرؤية، لكنها لا تصنع الحقيقة ولا تنقل المسؤولية من الإنسان إلى الآلة.</p>
          </div>
          <article className="ai-proof-card">
            <h3 style={{ marginTop: 0 }}>منهجية متعددة المراحل</h3>
            <p>فحص أولي، وتحليل مستقل، ومقارنة بين المخرجات، ثم تحقق من المستندات والوقائع قبل التقرير.</p>
            <p style={{ marginTop: 14 }}><Link className="link-s" to="/ai">استكشف منهجية الذكاء الاصطناعي والتحقق الرقمي</Link></p>
          </article>
        </div>
      </section>

      <AuditEthicsGuide />

      <section className="sec" aria-labelledby="h-exp">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">الخبرة</p>
            <h2 id="h-exp">خبرة عملية تُبنى عليها القرارات</h2>
            <p>أكثر من 20 عاماً بين الإدارة الإقليمية وإدارة المشروعات والرقابة المالية على المواقع الإنشائية.</p>
          </div>
          <div className="exp-links" data-reveal>
            <Link to="/experience"><b>الخبرات المهنية</b><span>المسيرة والمناصب</span></Link>
            <Link to="/expertise"><b>مجالات الخبرة</b><span>12 مجالاً في أربعة محاور</span></Link>
            <Link to="/skills"><b>المهارات والمؤهلات</b><span>التعليم والمهارات</span></Link>
            <Link to="/cv"><b>السيرة الذاتية</b><span>عرض وتحميل PDF</span></Link>
          </div>
        </div>
      </section>

      <section className="sec alt" aria-labelledby="h-why">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">لماذا ناجي؟</p>
            <h2 id="h-why">لماذا العمل معي؟</h2>
          </div>
          <div className="why" data-reveal>
            {why.map(([t, d]) => (
              <div key={t}><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <AuditReadinessDiagnostic />

      <LeadershipStats />

      <section className="band" id="booking" aria-labelledby="h-cta">
        <div className="wrap">
          <div>
            <h2 id="h-cta">لا تنتظر حتى تتحول المشكلة إلى خسارة.</h2>
            <p className="band-p">ابدأ بتشخيص وضع منشأتك وتحديد أهم نقاط التحسين.</p>
          </div>
          <div className="acts">
            <Link className="btn btn-gold" to="/contact">احجز جلسة تشخيص</Link>
            <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener">تواصل عبر WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  );
}

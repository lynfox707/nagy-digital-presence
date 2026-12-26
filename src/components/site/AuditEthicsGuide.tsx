import { AlertTriangle, ChevronLeft, ChevronRight, FileSearch, Scale, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useId, useState, type KeyboardEvent } from "react";

interface GuidePillar {
  id: string;
  number: string;
  enTitle: string;
  title: string;
  summary: string;
  highlights: readonly string[];
  icon: "screening" | "anomaly" | "contract" | "governance";
}

const PILLARS: readonly GuidePillar[] = [
  {
    id: "value",
    number: "01",
    enTitle: "AI-Assisted Analysis & Institutional Development",
    title: "التحليل والإنجاز والتطوير المؤسسي",
    summary: "توظيف أدوات الذكاء الاصطناعي في قراءة البيانات المالية والتشغيلية، واختبار الفرضيات، وبناء مؤشرات الأداء والمتابعة، وتجهيز معلومات أوضح تدعم القرار الإداري.",
    highlights: [
      "تحليل البيانات والسجلات المتاحة واستخراج الأنماط والاستثناءات ذات الصلة.",
      "بناء مؤشرات متابعة وإنذار مبكر تتناسب مع طبيعة النشاط وجودة البيانات.",
      "إعداد مخرجات تحليلية وخطط تطوير وفق نطاق عمل واضح ومقابل مهني متفق عليه.",
    ],
    icon: "screening",
  },
  {
    id: "comparison",
    number: "02",
    enTitle: "Cross-Department Consistency Review",
    title: "مقارنة تقارير الإدارات وكشف التناقضات",
    summary: "مقارنة الصيغ والتقارير الصادرة عن الإدارات المختلفة، وفحص اختلاف الأرقام والتواريخ والكميات والمسؤوليات والمستندات المرجعية، للوصول إلى نقاط تحتاج إلى تفسير أو تحقق.",
    highlights: [
      "إعداد مصفوفة فروق بين التقارير والإصدارات المتعددة.",
      "تمييز الاختلاف الطبيعي الناتج عن اختلاف الاختصاص عن التناقض غير المفسر.",
      "رصد مؤشرات التلاعب المحتمل دون تحويل الاشتباه إلى اتهام أو حكم مسبق.",
    ],
    icon: "anomaly",
  },
  {
    id: "ai-review",
    number: "03",
    enTitle: "AI Output Verification",
    title: "مراجعة الذكاء الاصطناعي والتحقق من مخرجاته",
    summary: "فحص المخرجات التي تنتجها النماذج نفسها، بما يشمل صحة الادعاءات والمراجع والاقتباسات والحسابات، واختبار احتمالات الاختلاق أو التحريف أو الاستنتاج غير المدعوم.",
    highlights: [
      "مراجعة المصادر والروابط والبيانات التي يستند إليها كل استنتاج.",
      "استخدام أكثر من نموذج بوصفه مراجعة مستقلة مساعدة، لا ضمانًا لصحة النتيجة.",
      "العودة إلى المستندات الأصلية والقرائن المستقلة قبل اعتماد أي نتيجة.",
    ],
    icon: "contract",
  },
  {
    id: "governance",
    number: "04",
    enTitle: "Human Governance, Privacy & Accountability",
    title: "الحوكمة البشرية وسرية البيانات والمسؤولية",
    summary: "التقنية توسّع الرؤية ولا تصنع الحقيقة. تظل مسؤولية التفسير والحكم واعتماد النتائج بشرية، مع تقليل البيانات الحساسة وحمايتها وعدم رفعها إلى الخدمات السحابية دون تصريح وضوابط مناسبة.",
    highlights: [
      "تحديد ما يمكن تحليله محليًا وما يجوز إرساله إلى خدمات سحابية بعد التنقيح والتصريح.",
      "توثيق الأدلة والقيود ودرجة الثقة والتمييز بين المؤشر والواقعة المثبتة.",
      "عدم إصدار اتهام بالغش أو التزييف دون أدلة قابلة للفحص والتحقق.",
    ],
    icon: "governance",
  },
] as const;

function PillarIcon({ icon }: { icon: GuidePillar["icon"] }) {
  switch (icon) {
    case "screening":
      return <FileSearch size={22} aria-hidden="true" />;
    case "anomaly":
      return <AlertTriangle size={22} aria-hidden="true" />;
    case "contract":
      return <Scale size={22} aria-hidden="true" />;
    case "governance":
      return <ShieldCheck size={22} aria-hidden="true" />;
  }
}

export function AuditEthicsGuide() {
  const headingId = useId();
  const [activeIndex, setActiveIndex] = useState(0);

  const total = PILLARS.length;
  const activePillar = PILLARS[activeIndex] ?? PILLARS[0];

  const goTo = (index: number) => {
    const normalized = ((index % total) + total) % total;
    setActiveIndex(normalized);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeIndex + 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(total - 1);
    }
  };

  return (
    <section className="sec alt guide-sec" aria-labelledby={headingId}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">الذكاء الاصطناعي والرقابة في العصر الرقمي</p>
          <h2 id={headingId}>بناء القيمة… وحماية الحقيقة</h2>
          <p>
            الذكاء الاصطناعي أداة مساندة للتحليل والمقارنة، وقد يخطئ أو يختلق مراجع أو يستنتج ما لا تدعمه البيانات. لذلك تُراجع المخرجات وتُقاطع بالمستندات والواقع، ويظل الحكم النهائي والمسؤولية بيد الإنسان.
          </p>
        </div>

        <div
          className="guide-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="دليل الرقابة والأخلاقيات في عصر الذكاء الاصطناعي"
          onKeyDown={handleKeyDown}
        >
          <div className="guide-controls">
            <div className="guide-tabs" role="tablist" aria-label="ركائز الدليل الأربع">
              {PILLARS.map((pillar, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    id={`guide-tab-${pillar.id}`}
                    aria-selected={selected}
                    aria-controls={`guide-slide-${pillar.id}`}
                    className={`guide-tab${selected ? " is-active" : ""}`}
                    onClick={() => goTo(idx)}
                  >
                    <span className="guide-tab-num">{pillar.number}</span>
                    <span className="guide-tab-title">{pillar.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="guide-arrows" aria-label="التنقل بين الشرائح">
              <button
                type="button"
                className="guide-arrow"
                aria-label="الشريحة السابقة"
                onClick={() => goTo(activeIndex - 1)}
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
              <span className="guide-counter" aria-live="polite">
                {activeIndex + 1} / {total}
              </span>
              <button
                type="button"
                className="guide-arrow"
                aria-label="الشريحة التالية"
                onClick={() => goTo(activeIndex + 1)}
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="guide-viewport">
            <div
              className="guide-track"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            >
              {PILLARS.map((pillar, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={pillar.id}
                    id={`guide-slide-${pillar.id}`}
                    role="tabpanel"
                    aria-labelledby={`guide-tab-${pillar.id}`}
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} من ${total}: ${pillar.title}`}
                    aria-hidden={!isActive}
                    className="guide-slide"
                  >
                    <div className="guide-card">
                      <div className="guide-card-top">
                        <span className="guide-badge">
                          <PillarIcon icon={pillar.icon} />
                          <span>الركيزة {pillar.number}</span>
                        </span>
                        <span className="guide-en">{pillar.enTitle}</span>
                      </div>
                      <h3>{pillar.title}</h3>
                      <p className="guide-summary">{pillar.summary}</p>
                      <ul className="guide-points">
                        {pillar.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="guide-dots" aria-label="مؤشر الشرائح">
            {PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                className={`guide-dot${idx === activeIndex ? " is-active" : ""}`}
                aria-label={`الانتقال إلى الركيزة ${idx + 1}: ${pillar.title}`}
                aria-current={idx === activeIndex ? "true" : undefined}
                onClick={() => goTo(idx)}
              />
            ))}
          </div>
          <p className="sr" aria-live="polite">
            {`الشريحة الحالية ${activeIndex + 1} من ${total}: ${activePillar?.title ?? ""}`}
          </p>
        </div>

        <div className="guide-cta">
          <Link className="btn btn-ink guide-cta-btn" to="/contact">
            طلب خدمة التحليل والتحقق
          </Link>
          <p className="guide-preview-link">يُحدد نطاق العمل والأدوات ومستوى السرية والتسليمات قبل بدء أي مراجعة.</p>
        </div>
      </div>
    </section>
  );
}

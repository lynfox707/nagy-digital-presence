import { AlertTriangle, ChevronLeft, ChevronRight, Download, ExternalLink, FileSearch, Scale, ShieldCheck } from "lucide-react";
import { useId, useState, type KeyboardEvent } from "react";

const PRESENTATION_PDF = "/strategic-audit-ai.pdf";
const PRESENTATION_VIEW_URL =
  "https://github.com/lynfox707/gm-nagy/releases/download/v1.0-pdf/strategic-audit-ai.pdf";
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
    id: "screening",
    number: "01",
    enTitle: "Comprehensive AI-Assisted Screening vs. Sampling",
    title: "فحص شامل للبيانات وقيود دفتر الأستاذ بمساعدة الذكاء الاصطناعي بدلاً من العينات المحدودة",
    summary:
      "في بيئة البيانات المعقدة لم يعد الاعتماد على أخذ عينات عشوائية محدودة كافياً؛ لذا يساعد المساعد الرقمي (Gemini) في الانتقال من التدقيق الجزئي إلى التحليل الشامل لكامل السجلات المالية وقيود الأستاذ لاستخراج أدلة أدق وحماية الموارد.",
    highlights: [
      "الانتقال من الفحص بالعينة المحدودة إلى قراءة مجمل السجلات والمعاملات المالية.",
      "رصد المخاطر الناشئة والحالات الشاذة التي قد تغفلها المراجعة التقليدية الجزئية.",
      "توجيه وقت المدقق وجهده الميداني نحو المواضع الأعلى خطورة وأهمية.",
    ],
    icon: "screening",
  },
  {
    id: "anomaly",
    number: "02",
    enTitle: "Fraud & Anomaly Detection",
    title: "كشف الشذوذ والمعاملات المالية غير العادية فورياً",
    summary:
      "يجمع نموذج التآزر الهجين بين الدقة والسرعة الرقمية في رصد الأنماط المحاسبية غير المعتادة، وبين النزاهة والشك المهني البشري لفهم السياق والنوايا وراء الأرقام — فالآلات تحدد الاختلاف، والبشر يقررون الصواب.",
    highlights: [
      "التحديد الرياضي والإحصائي للحالات الشاذة والانحرافات عن السياق التشغيلي المعتاد.",
      "إعمال الشك المهني البشري لفهم السياق وتفادي الوقوع في فخ الإنذارات الكاذبة.",
      "تعزيز استشعار مؤشرات الاحتيال المعقد عبر الجمع بين التحليل الآلي والتفكير النقدي.",
    ],
    icon: "anomaly",
  },
  {
    id: "contract",
    number: "03",
    enTitle: "Contract & Ledger Review Support",
    title: "أتمتة مراجعة العقود والقيود المحاسبية مع التحقق البشري",
    summary:
      "يساعد الذكاء الاصطناعي في معالجة البيانات غير المهيكلة ومطابقة العقود واستخراج المعلومات، مع إخضاع كل مخرج للتفسير النقدي ومقاطعة الأدلة لتجنب مخاطر الصندوق الأسود مثل انحياز الأتمتة أو الهلوسة أو غياب الشفافية.",
    highlights: [
      "دعم مطابقة بنود العقود والالتزامات مع القيود المحاسبية والمستندات المؤيدة.",
      "ضبط جودة المدخلات وهندسة الاستعلام المسؤول لتوجيه التحليل في المسار الصحيح.",
      "عدم قبول مخرجات الآلة كمسلّمات ومقاطعتها بأدلة مستندية وميدانية لتجنب انحياز الأتمتة.",
    ],
    icon: "contract",
  },
  {
    id: "governance",
    number: "04",
    enTitle: "Human Moral Governance & Skepticism",
    title: "الحوكمة الأخلاقية والشك المهني والمسؤولية النهائية بقيادة أ. ناجي رزق",
    summary:
      "الذكاء الاصطناعي يدقق الأرقام، بينما يحكم الإنسان على الأخلاق والنوايا. ترتكز الحوكمة الأخلاقية على الأمانة والضمير، والشك المهني، والحكم التقديري في ظروف عدم اليقين — فالتكنولوجيا تدعم، لكن الضمير البشري هو من يقود.",
    highlights: [
      "جيمناي أداة مساعدة واستشارية غير مسؤولة قانونياً، والمساءلة النهائية بيد أ. ناجي رزق.",
      "الالتزام بالشفافية والإفصاح وحماية سرية البيانات المؤسسية وخصوصيتها.",
      "توثيق الأساس المنطقي للقرار المالي والأخلاقي بما يتوافق مع المعايير الرقابية الدولية.",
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
          <p className="eyebrow">التآزر الاستراتيجي بين القيادة البشرية والذكاء الاصطناعي</p>
          <h2 id={headingId}>دليل الرقابة والأخلاقيات في عصر الذكاء الاصطناعي</h2>
          <p>
            يمنحك Gemini الرؤية التحليلية الشاملة للبيانات، بينما يمنح أ. ناجي رزق هذه البيانات معناها وسياقها وقيمتها الأخلاقية عبر الأمانة والشك المهني والحكم التقديري.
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
          <a
            className="btn btn-ink guide-cta-btn"
            href={PRESENTATION_PDF}
            download="التآزر-الاستراتيجي-التدقيق-المالي-والذكاء-الاصطناعي.pdf"
          >
            <Download size={18} aria-hidden="true" />
            <span>تحميل العرض التقديمي الكامل (PDF)</span>
          </a>
          <a
            className="link-ink guide-preview-link"
            href={PRESENTATION_PDF}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>فتح العرض التقديمي في نافذة جديدة</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

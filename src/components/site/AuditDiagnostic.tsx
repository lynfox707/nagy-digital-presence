import { ArrowRight, CheckCircle2, RotateCcw, ShieldAlert, ShieldCheck, Shield } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useId, useState } from "react";

interface QuizOption {
  label: string;
  score: number;
}

interface QuizStep {
  id: string;
  question: string;
  options: readonly QuizOption[];
}

const STEPS: readonly QuizStep[] = [
  {
    id: "inventory-waste",
    question: "هل تعاني من فروقات في المخزون أو الهدر المالي؟",
    options: [
      { label: "نعم", score: 2 },
      { label: "نادراً", score: 1 },
      { label: "لا", score: 0 },
    ],
  },
  {
    id: "monthly-reports",
    question: "هل تتأخر التقارير المالية الشهرية عن موعدها؟",
    options: [
      { label: "نعم", score: 2 },
      { label: "أحياناً", score: 1 },
      { label: "لا", score: 0 },
    ],
  },
  {
    id: "random-sampling",
    question: "هل تعتمد عمليات التدقيق لديك على عينات عشوائية محدودة؟",
    options: [
      { label: "نعم", score: 2 },
      { label: "لا نعلم", score: 1 },
      { label: "لا", score: 0 },
    ],
  },
  {
    id: "ai-anomaly",
    question: "هل تستخدم تقنيات الذكاء الاصطناعي لكشف الشذوذ المالي؟",
    options: [
      { label: "لا", score: 2 },
      { label: "قيد التجربة", score: 1 },
      { label: "نعم", score: 0 },
    ],
  },
] as const;

type RiskLevel = "high" | "medium" | "low";

interface RiskSummary {
  level: RiskLevel;
  badge: string;
  title: string;
  description: string;
  recommendations: readonly string[];
}

function evaluateRisk(totalScore: number): RiskSummary {
  if (totalScore >= 5) {
    return {
      level: "high",
      badge: "مؤشرات تستحق مراجعة عاجلة",
      title: "ثغرات رقابية تستوجب تحديد الفجوات التي تستحق فحصًا أعمق",
      description:
        "تشير إجاباتك إلى احتمال وجود هدر مالي أو تأخر في التقارير مع استمرار الاعتماد على عينات عشوائية محدودة في بيئة بيانات معقدة — وهو ما يستدعي تحديد السجلات والعمليات التي تستحق مراجعة أعمق، ثم التحقق من النتائج بالمستندات والواقع.",
      recommendations: [
        "تحديد السجلات والمجالات التي تحتاج إلى مراجعة أوسع وفق طبيعة البيانات المتاحة.",
        "إخضاع أي مؤشرات شاذة للتفسير النقدي ومقاطعة الأدلة لتحديد السبب الجذري وتفادي الإنذارات الكاذبة.",
        "إحكام الصلاحيات وجدولة التقارير الشهرية مع بقاء الحكم التقديري والمسؤولية بيد القيادة البشرية.",
      ],
    };
  }
  if (totalScore >= 2) {
    return {
      level: "medium",
      badge: "مؤشرات تحتاج إلى متابعة",
      title: "ضوابط أساسية قائمة تحتاج إلى معادلة التآزر بين الدقة الرقمية والشك المهني",
      description:
        "توجد نقاط متابعة أولية، إلا أن بقاء فجوات في وتيرة التقارير أو غياب الفحص التحليلي المنظم قد يترك انحرافات غير مرصودة. الدمج بين الفحص التحليلي بمساعدة أدوات التحليل والحكم التقديري البشري يرفع موثوقية الرقابة دون الوقوع في انحياز الأتمتة.",
      recommendations: [
        "مراجعة القيود والعقود ضمن حدود البيانات المتاحة، ومقارنة النتائج بمصادرها والمستندات المؤيدة.",
        "فحص الاستثناءات غير المعتادة بشك مهني يفرّق بين الخطأ التشغيلي والإنذار الكاذب أو الاحتيال.",
        "تثبيت ضوابط المراجعة الدورية ومصفوفة المهام والمسؤوليات بين الفروع والإدارة.",
      ],
    };
  }
  return {
    level: "low",
    badge: "مؤشرات أولية مطمئنة",
    title: "جاهزية رقابية متقدمة تُستكمل بإطار الحوكمة الأخلاقية والرقابة المستمرة",
    description:
      "تشير معطياتك إلى انضباط جيد في التقارير والرقابة؛ وللحفاظ على هذا المستوى يجب ضمان عدم الركون لمخرجات الأتمتة وحدها، ومواصلة التفسير النقدي وحماية سرية البيانات مع إبقاء الإنسان في مركز القرار.",
    recommendations: [
      "تطبيق دورة الحوكمة الرباعية: جودة المدخلات، الاستعلام المسؤول، التفسير النقدي، والقرار الموثق.",
      "الوقاية من انحياز الأتمتة وهلوسة الذكاء الاصطناعي عبر مقاطعة النتائج بأدلة مستقلة.",
      "الالتزام المستمر بالشفافية وحماية سرية البيانات والمساءلة البشرية أمام تحديات التوسع.",
    ],
  };
}

function RiskIcon({ level }: { level: RiskLevel }) {
  if (level === "high") return <ShieldAlert size={22} aria-hidden="true" />;
  if (level === "medium") return <Shield size={22} aria-hidden="true" />;
  return <ShieldCheck size={22} aria-hidden="true" />;
}

export function AuditReadinessDiagnostic() {
  const headingId = useId();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);

  const step = STEPS[currentStep] ?? STEPS[0];
  if (!step) return null;
  const totalSteps = STEPS.length;

  const totalScore = STEPS.reduce((sum, item) => sum + (answers[item.id] ?? 0), 0);
  const risk = evaluateRisk(totalScore);

  const handleSelect = (stepId: string, score: number) => {
    const updated = { ...answers, [stepId]: score };
    setAnswers(updated);
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResult(false);
  };

  return (
    <section className="sec diag-sec" aria-labelledby={headingId}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">تشخيص ذاتي سريع</p>
          <h2 id={headingId}>مؤشر استرشادي للجاهزية الرقابية</h2>
          <p>
            أجب عن أربع خطوات استرشادية لتحديد موضوعات قد تستحق مراجعة أعمق. هذه النتيجة ليست تدقيقًا ولا حكمًا على مستوى المخاطر الفعلي.
          </p>
        </div>

        <div className="diag-shell">
          <div className="diag-progress" aria-label="تقدم الفحص">
            {STEPS.map((item, idx) => {
              const answered = answers[item.id] !== undefined;
              const active = !showResult && idx === currentStep;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`diag-step-pill${active ? " is-active" : ""}${answered ? " is-done" : ""}`}
                  aria-current={active ? "step" : undefined}
                  onClick={() => {
                    setShowResult(false);
                    setCurrentStep(idx);
                  }}
                >
                  <span className="diag-step-num">0{idx + 1}</span>
                  <span>الخطوة {idx + 1}</span>
                </button>
              );
            })}
          </div>

          {!showResult ? (
            <div className="diag-card" role="region" aria-live="polite">
              <div className="diag-card-meta">
                <span>
                  الخطوة {currentStep + 1} من {totalSteps}
                </span>
                {currentStep > 0 && (
                  <button
                    type="button"
                    className="diag-back"
                    onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                    <span>السابق</span>
                  </button>
                )}
              </div>

              <h3 className="diag-question">{step.question}</h3>

              <div className="diag-options" role="group" aria-label={step.question}>
                {step.options.map((opt) => {
                  const selected = answers[step.id] === opt.score;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      className={`diag-opt${selected ? " is-selected" : ""}`}
                      aria-pressed={selected}
                      onClick={() => handleSelect(step.id, opt.score)}
                    >
                      <span>{opt.label}</span>
                      {selected && <CheckCircle2 size={18} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className={`diag-result is-${risk.level}`} role="status" aria-live="polite">
              <div className="diag-result-head">
                <span className={`diag-risk-badge is-${risk.level}`}>
                  <RiskIcon level={risk.level} />
                  <span>{risk.badge}</span>
                </span>
                <button type="button" className="diag-reset" onClick={handleReset}>
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>إعادة الفحص</span>
                </button>
              </div>

              <h3>{risk.title}</h3>
              <p className="diag-result-desc">{risk.description}</p>

              <ul className="diag-recs">
                {risk.recommendations.map((rec) => (
                  <li key={rec}>{rec}</li>
                ))}
              </ul>

              <div className="diag-result-acts">
                <Link className="btn btn-gold" to="/contact">
                  احجز جلسة تشخيص لمناقشة نتائج الفحص
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

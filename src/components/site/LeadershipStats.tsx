import { useId } from "react";

interface StatCardItem {
  value: string;
  tag: string;
  description: string;
}

const STAT_CARDS: readonly StatCardItem[] = [
  {
    value: "350,000+ جنيه",
    tag: "مرجع من حالة سابقة موثقة",
    description: "قيمة أموال ومنافع تم كشفها وضبطها واستردادها لصالح الشركة في حالة سابقة.",
  },
  {
    value: "تحليل مدعوم بالذكاء الاصطناعي",
    tag: "أداة مساندة للتحليل والتحقق",
    description: "تحليل البيانات ومقارنة المخرجات ورصد مؤشرات تستحق الفحص، مع التحقق من المصادر والمستندات قبل اعتماد النتائج.",
  },
  {
    value: "+20 عاماً",
    tag: "خبرة ميدانية متراكمة",
    description: "مسار مهني متراكم في المبيعات والمتابعة الإقليمية وإدارة المشروعات والرقابة المالية والتشغيلية.",
  },
] as const;

export function LeadershipStats() {
  const headingId = useId();

  return (
    <section className="sec alt lead-stats-sec" aria-labelledby={headingId}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">مؤشرات الأثر والخبرة</p>
          <h2 id={headingId}>مؤشرات من واقع الخبرة</h2>
        </div>

        <div className="lead-stats-grid">
          {STAT_CARDS.map((card) => (
            <article className="lead-stat-card" key={card.value}>
              <span className="lead-stat-tag">{card.tag}</span>
              <h3 className="lead-stat-val">{card.value}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

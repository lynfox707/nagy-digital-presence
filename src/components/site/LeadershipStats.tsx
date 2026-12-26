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
    description: "أموال تم استردادها وحمايتها من الهدر المالي في حالات سابقة.",
  },
  {
    value: "فحص شامل بالذكاء الاصطناعي",
    tag: "تغطية رقابية أوسع",
    description: "توسيع نطاق مراجعة البيانات والقيود المحاسبية لما يتجاوز العينات المحدودة تحت إشراف بشري.",
  },
  {
    value: "+20 عاماً",
    tag: "خبرة ميدانية متراكمة",
    description: "خبرة ميدانية في المحاسبة والرقابة المالية وإدارة المخاطر.",
  },
] as const;

export function LeadershipStats() {
  const headingId = useId();

  return (
    <section className="sec alt lead-stats-sec" aria-labelledby={headingId}>
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">مؤشرات الأثر والخبرة</p>
          <h2 id={headingId}>أرقام النجاح والريادة</h2>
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

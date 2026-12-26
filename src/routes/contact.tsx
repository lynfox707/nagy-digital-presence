import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { WA, pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("احجز جلسة تشخيص", "اطلب جلسة تشخيص إداري ومالي لمنشأتك مع ناجي رزق ناجي عبر واتساب أو الهاتف أو البريد."),
  component: Contact,
});

const fields = [
  ["name", "الاسم", "text", true],
  ["org", "اسم المنشأة", "text", true],
  ["sector", "النشاط", "text", false],
  ["size", "حجم المنشأة أو عدد الفروع", "text", false],
  ["phone", "رقم الهاتف / WhatsApp", "tel", true],
  ["email", "البريد الإلكتروني", "email", false],
] as const;

function Contact() {
  const [copied, setCopied] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    let t = `السلام عليكم، أنا ${g("name")} من ${g("org")}. أرغب في حجز جلسة تشخيص.`;
    if (g("sector")) t += `\nالنشاط: ${g("sector")}`;
    if (g("size")) t += `\nحجم المنشأة / الفروع: ${g("size")}`;
    if (g("problem")) t += `\nالمشكلة الرئيسية: ${g("problem")}`;
    t += `\nرقم التواصل: ${g("phone")}`;
    if (g("email")) t += `\nالبريد: ${g("email")}`;
    window.open(`${WA}?text=${encodeURIComponent(t)}`, "_blank", "noopener");
  };
  const copy = (v: string) =>
    navigator.clipboard?.writeText(v).then(() => {
      setCopied(v);
      setTimeout(() => setCopied(""), 1500);
    });

  const lines: [string, string][] = [
    ["واتساب والهاتف الأساسي", "01103438738"],
    ["البريد الإلكتروني", "nagyelraey@gmail.com"],
    ["الموقع", "العجمي، الإسكندرية"],
  ];

  return (
    <div className="sec">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">التواصل</p>
          <h1 className="h1">لنبدأ من المشكلة</h1>
          <p>اكتب باختصار ما تواجهه، وسأتواصل معك لتحديد موعد جلسة التشخيص.</p>
        </div>
        <div className="contact-grid">
          <form className="card form" onSubmit={submit}>
            <div className="f2">
              {fields.map(([n, l, t, r]) => (
                <label key={n}>
                  {l}{r && <span aria-hidden="true" className="req"> *</span>}
                  <input name={n} type={t} required={r} autoComplete={n === "phone" ? "tel" : n === "email" ? "email" : n === "name" ? "name" : n === "org" ? "organization" : "off"} dir={t === "tel" || t === "email" ? "ltr" : undefined} />
                </label>
              ))}
            </div>
            <label>
              المشكلة الرئيسية
              <textarea name="problem" placeholder="مثال: زيادة المصروفات دون تفسير، فروق مخزون بين الفروع…" />
            </label>
            <button className="btn btn-gold" type="submit">طلب جلسة تشخيص</button>
            <p className="note" style={{ marginTop: 0 }}>يفتح الطلب في WhatsApp برسالة جاهزة. لا تُحفظ بياناتك في أي مكان.</p>
          </form>
          <aside className="card">
            <h2 className="h3">تواصل مباشر</h2>
            {lines.map(([l, v]) => (
              <div className="cline" key={v}>
                <div><small>{l}</small><strong>{v}</strong></div>
                <button type="button" className="copy" onClick={() => copy(v)}>{copied === v ? "تم النسخ" : "نسخ"}</button>
              </div>
            ))}
            <a className="btn btn-ink" style={{ marginTop: 16, width: "100%" }} href={WA} target="_blank" rel="noopener">تواصل عبر WhatsApp</a>
          </aside>
        </div>
      </div>
    </div>
  );
}

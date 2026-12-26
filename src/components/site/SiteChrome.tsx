import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const WA = "https://wa.me/201103438738";

const navItems = [
  { to: "/", label: "الرئيسية", match: ["/"] },
  { to: "/expertise", label: "الخدمات", match: ["/expertise", "/ai"] },
  { to: "/approach", label: "المنهجية", match: ["/approach"] },
  { to: "/cases", label: "دراسات الحالة", match: ["/cases"] },
  { to: "/experience", label: "الخبرة", match: ["/experience", "/about", "/skills", "/cv"] },
  { to: "/", hash: "sectors", label: "القطاعات", match: [] },
  { to: "/contact", label: "التواصل", match: ["/contact"] },
] as const;

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
    const el = hash ? document.getElementById(hash) : null;
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <header className={`top${open ? " open" : ""}`} id="top">
      <div className="wrap">
        <Link className="brand" to="/">
          <span className="mark" aria-hidden="true">NRN</span>
          <span>ناجي رزق ناجي</span>
        </Link>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((o) => !o)}
        >
          القائمة
        </button>
        <nav className="nav" id="nav" aria-label="التنقل الرئيسي">
          {navItems.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              {...("hash" in n ? { hash: n.hash } : {})}
              activeOptions={{ exact: true, includeHash: true }}
              aria-current={(n.match as readonly string[]).includes(pathname) && !hash ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
          <Link className="cta" to="/contact">احجز جلسة تشخيص</Link>
        </nav>
      </div>
    </header>
  );
}

const footLinks = [
  ["/", "الرئيسية"],
  ["/about", "عني"],
  ["/experience", "الخبرات"],
  ["/expertise", "مجالات الخبرة"],
  ["/ai", "الذكاء الاصطناعي"],
  ["/approach", "منهجية العمل"],
  ["/cases", "نماذج الخبرة"],
  ["/skills", "المهارات والتعليم"],
  ["/cv", "السيرة الذاتية"],
  ["/contact", "التواصل"],
] as const;

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div>
          <b>ناجي رزق ناجي</b>
          <p>مدير إداري وتطوير مؤسسي | رقابة مالية وتشغيلية</p>
          <p style={{ direction: "ltr", textAlign: "right", marginTop: 8 }}>
            01103438738 · nagyelraey@gmail.com
          </p>
        </div>
        <ul aria-label="روابط الموقع">
          {footLinks.map(([to, l]) => (
            <li key={to}>
              <Link to={to}>{l}</Link>
            </li>
          ))}
        </ul>
        <p className="cp">© 2026 ناجي رزق ناجي — جميع الحقوق محفوظة</p>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="mbar" role="region" aria-label="تواصل سريع">
      <Link className="btn btn-gold" to="/contact">احجز جلسة تشخيص</Link>
      <a className="btn btn-wa" href={WA} target="_blank" rel="noopener" aria-label="WhatsApp">WhatsApp</a>
    </div>
  );
}

export function pageHead(title: string, description: string) {
  const t = `${title} | ناجي رزق ناجي`;
  return {
    meta: [
      { title: t },
      { name: "description", content: description },
      { property: "og:title", content: t },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_EG" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: t },
      { name: "twitter:description", content: description },
    ],
  };
}


import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, type MouseEvent } from "react";
import { pages, type PageKey } from "@/content/pages";
import photo from "@/assets/nagy-photo.jpg.asset.json";
import cv from "@/assets/nagy-cv.pdf.asset.json";

export function HtmlPage({ page }: { page: PageKey }) {
  const ref = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const html = pages[page].replaceAll("__PHOTO__", photo.url).replaceAll("__CV__", cv.url);

  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (!a || !href || !href.startsWith("/") || a.target === "_blank" || href.startsWith("/__l5e")) return;
    e.preventDefault();
    navigate({ to: href });
  };

  useEffect(() => {
    const root = ref.current;
    if (!root || page !== "contact") return;
    const get = (id: string) => root.querySelector<HTMLInputElement>("#" + id);
    const wa = root.querySelector<HTMLAnchorElement>("#wa");
    const build = () => {
      const [n, o, s, d, p] = ["f-name", "f-org", "f-sector", "f-need", "f-phone"].map(
        (i) => get(i)?.value.trim() ?? "",
      );
      let t = "السلام عليكم، أرغب في حجز جلسة تشخيص أولية.";
      if (n || o || s || d || p) {
        t = "السلام عليكم، أنا " + (n || "") + (o ? " من " + o : "") + (s ? " (القطاع: " + s + ")" : "") + ".";
        if (d) t += "\nالتحدي الحالي: " + d;
        if (p) t += "\nرقم التواصل: " + p;
      }
      if (wa) wa.href = "https://wa.me/201103438738?text=" + encodeURIComponent(t);
    };
    root.addEventListener("input", build);
    root.addEventListener("change", build);
    const form = root.querySelector("form");
    const onSubmit = (e: Event) => { e.preventDefault(); build(); wa?.click(); };
    form?.addEventListener("submit", onSubmit);
    const onCopy = (e: Event) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>("button.copy");
      if (!b) return;
      navigator.clipboard?.writeText(b.dataset["copy"] || "").then(() => {
        b.textContent = "تم النسخ";
        setTimeout(() => (b.textContent = "نسخ"), 1500);
      });
    };
    root.addEventListener("click", onCopy);
    build();
    return () => {
      root.removeEventListener("input", build);
      root.removeEventListener("change", build);
      root.removeEventListener("click", onCopy);
      form?.removeEventListener("submit", onSubmit);
    };
  }, [page]);

  return <section ref={ref} onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}

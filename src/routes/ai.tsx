import { createFileRoute } from "@tanstack/react-router";
import { AuditEthicsGuide } from "@/components/site/AuditEthicsGuide";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/ai")({
  head: () =>
    pageHead(
      "التدقيق المالي المدعوم بالذكاء الاصطناعي (Gemini) — بقيادة ناجي",
      "يساعد Gemini في الفحص الشامل للبيانات المالية وقيود الأستاذ بما يتجاوز العينات التقليدية المحدودة لرصد الانحرافات بسرعة أكبر، مع بقاء الحكم البشري والشك المهني وأخلاقيات المهنة والمسؤولية النهائية بيد ناجي.",
    ),
  component: () => (
    <>
      <HtmlPage page="ai" />
      <AuditEthicsGuide />
    </>
  ),
});

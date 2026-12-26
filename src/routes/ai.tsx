import { createFileRoute } from "@tanstack/react-router";
import { AuditEthicsGuide } from "@/components/site/AuditEthicsGuide";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/ai")({
  head: () =>
    pageHead(
      "الذكاء الاصطناعي والتحقق الرقمي | ناجي رزق ناجي",
      "خدمات تحليل وتطوير مدعومة بالذكاء الاصطناعي، ومراجعة مستقلة للمخرجات والتقارير الرقمية، ومقارنة بيانات الإدارات والتحقق من الأدلة مع بقاء الحكم والمسؤولية النهائية بشرية.",
    ),
  component: () => (
    <>
      <HtmlPage page="ai" />
      <AuditEthicsGuide />
    </>
  ),
});

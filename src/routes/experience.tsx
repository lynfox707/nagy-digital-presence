import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/experience")({
  head: () => pageHead("الخبرات المهنية", "أكثر من 20 عاماً من الخبرة بين الإدارة الإقليمية وإدارة المشروعات والرقابة المالية على المواقع الإنشائية."),
  component: () => <HtmlPage page="experience" />,
});

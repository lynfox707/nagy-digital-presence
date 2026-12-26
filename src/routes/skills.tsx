import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/skills")({
  head: () => pageHead("المهارات والتعليم", "المهارات المهنية والمؤهلات التعليمية لناجي رزق ناجي في الإدارة والرقابة وتطوير الأعمال."),
  component: () => <HtmlPage page="skills" />,
});

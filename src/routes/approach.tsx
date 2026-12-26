import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/approach")({
  head: () => pageHead("منهجية العمل", "منهجية من خمس مراحل: الفهم والتشخيص، تحليل النظام، التوصيات، التنفيذ والمتابعة، ثم التقييم والتحسين."),
  component: () => <HtmlPage page="approach" />,
});

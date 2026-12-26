import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/cases")({
  head: () => pageHead("نماذج الخبرة", "نماذج من خبرة عملية في الرقابة المالية وضبط الهدر وتنظيم العمل في المواقع والمشروعات."),
  component: () => <HtmlPage page="cases" />,
});

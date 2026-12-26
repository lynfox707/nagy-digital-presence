import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/about")({
  head: () => pageHead("من أنا", "تعرّف على ناجي رزق ناجي، مسيرته من المبيعات إلى الإشراف الإداري والرقابة المالية، وقيمه المهنية."),
  component: () => <HtmlPage page="about" />,
});

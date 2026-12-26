import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/cv")({
  head: () => pageHead("السيرة الذاتية", "اطّلع على السيرة الذاتية لناجي رزق ناجي وحمّلها بصيغة PDF."),
  component: () => <HtmlPage page="cv" />,
});

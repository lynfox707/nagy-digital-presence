import { createFileRoute } from "@tanstack/react-router";
import { HtmlPage } from "@/components/site/HtmlPage";
import { pageHead } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/expertise")({
  head: () => pageHead("مجالات الخبرة", "اثنا عشر مجال خبرة في أربعة محاور: رقابة مالية وتشغيلية، أنظمة وإجراءات، أداء وتقارير، مواقع وفرق."),
  component: () => <HtmlPage page="expertise" />,
});

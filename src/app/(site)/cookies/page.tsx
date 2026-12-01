import { LegalPage } from "@/components/site/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cookies",
  description: "How the HR Pivot Works website uses cookies, and how to manage them in your browser.",
  path: "/cookies",
});

export default function Page() {
  return (
    <LegalPage title="Cookies" path="/cookies">
      <p>
        We use cookies to operate this website, analyze traffic, and improve services. You can accept or manage cookies through your browser
        settings.
      </p>
    </LegalPage>
  );
}

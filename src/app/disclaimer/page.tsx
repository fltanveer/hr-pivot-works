import { LegalPage } from "@/components/site/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Disclaimer",
  description: "The information on the HR Pivot Works website is general information only and is not legal, tax, or professional advice.",
  path: "/disclaimer",
});

export default function Page() {
  return (
    <LegalPage title="Disclaimer" path="/disclaimer">
      <p>
        The information on this website is provided for general informational purposes only and does not constitute legal, tax, or professional
        advice. Use of this website does not create an employment, advisory, fiduciary, or client relationship with HR Pivot Works. Professional
        services are provided only pursuant to a written agreement. While we strive to keep information accurate and current, HR Pivot Works makes no
        warranties regarding completeness or applicability to your specific situation.
      </p>
    </LegalPage>
  );
}

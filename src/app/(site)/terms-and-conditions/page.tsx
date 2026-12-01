import { LegalPage } from "@/components/site/LegalPage";
import { Rich } from "@/components/site/ui";
import legal from "@/content/legal.json";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms & Conditions", description: "The terms that govern access to and use of the HR Pivot Works website.", path: "/terms-and-conditions" });

type Block = { t: string; x: string };

export default function Page() {
  const blocks = (legal["terms-conditions"] as Block[]).slice(1);
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`ul-${out.length}`}>{list.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>);
    list = [];
  };
  blocks.forEach((b, i) => {
    if (b.t === "li") return void list.push(b.x);
    flush();
    if (b.t === "h2" || b.t === "h3") out.push(<h2 key={i}>{b.x}</h2>);
    else out.push(<p key={i}><Rich text={b.x} /></p>);
  });
  flush();
  return <LegalPage title="Terms & Conditions" path="/terms-and-conditions">{out}</LegalPage>;
}

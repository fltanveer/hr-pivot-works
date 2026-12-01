import Image from "next/image";
import { FinalCta } from "@/components/v3/sections";
import { BookBtn, PageHead } from "@/components/v3/ui";
import { PEOPLE } from "@/content/site";
import { PARTNERS_INTRO } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Partners and Advisors",
  description: "Decades of people leadership, business strategy and technology expertise, working together so your people grow stronger.",
  path: "/partners-and-advisors",
});

export default function V3Partners() {
  const [prue, ...advisors] = PEOPLE;
  return (
    <>
      <PageHead eyebrow="Partners & advisors" l1="One point of contact." l2="Trusted specialists behind it." lead={PARTNERS_INTRO}>
        <BookBtn />
      </PageHead>
      <section className="paper sec" aria-label="Founder">
        <div className="wrap">
          <article id={prue.slug} className="card grid gap-10 p-6 md:p-10 lg:grid-cols-12" data-up="">
            <div className="pic aspect-[4/5] lg:col-span-4">
              <Image src={prue.photo} alt={prue.name} width={900} height={1125} sizes="(min-width: 1024px) 30vw, 100vw" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <span className="badge !border-transparent !bg-[var(--paper)]">
                <span className="dot" />
                Founder
              </span>
              <h2 className="h2 mt-5">{prue.name}</h2>
              <p className="mono mt-3">{prue.role}</p>
              <div className="dim mt-6 space-y-4 text-[16px]">
                {prue.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>
      <section className="sec" aria-label="Advisors">
        <div className="wrap grid gap-4 lg:grid-cols-3">
          {advisors.map((p) => (
            <article key={p.slug} id={p.slug} className="card overflow-hidden" data-up="">
              <div className="pic aspect-[4/3] !rounded-none">
                <Image src={p.photo} alt={p.name} width={900} height={1125} sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              <div className="p-6">
                <p className="mono">{p.role}</p>
                <h2 className="h3 mt-3">{p.name}</h2>
                <div className="dim mt-4 space-y-3 text-[15px]">
                  {p.paragraphs.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}

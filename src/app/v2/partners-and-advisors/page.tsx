import Image from "next/image";
import { BookBtn, Label, Lines, PageHead } from "@/components/v2/ui";
import { PEOPLE } from "@/content/site";
import { PARTNERS_INTRO } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Partners and Advisors",
  description: "Decades of people leadership, business strategy and technology expertise, working together so your people grow stronger.",
  path: "/partners-and-advisors",
});

export default function V2Partners() {
  return (
    <>
      <PageHead label="Partners & advisors" lines={["One point", "of contact.", <span key="h" className="hl">A bench behind it.</span>]} lead={PARTNERS_INTRO}>
        <BookBtn />
      </PageHead>
      <section className="bone sec" aria-label="People">
        <div className="wrap space-y-32">
          {PEOPLE.map((p, i) => (
            <article key={p.slug} id={p.slug} className="grid gap-12 lg:grid-cols-12">
              <div className={`lg:col-span-4 ${i % 2 ? "lg:order-2 lg:col-start-9" : ""}`}>
                <div className="frame aspect-[4/5] rounded-[4px]" data-wipe="">
                  <Image src={p.photo} alt={p.name} width={900} height={1125} sizes="(min-width: 1024px) 30vw, 100vw" className="grayscale" />
                </div>
              </div>
              <div className={`lg:col-span-7 ${i % 2 ? "lg:order-1" : "lg:col-start-6"}`}>
                <Label className="muted">{p.role}</Label>
                <Lines as="h2" className="d d-l mt-6" lines={[p.name]} />
                <div className="body-l mt-8 space-y-5 text-[var(--ink-2)]" data-rise="">
                  {p.paragraphs.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

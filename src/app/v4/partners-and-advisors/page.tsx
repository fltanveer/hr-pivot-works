import Image from "next/image";
import { BookPill, PageIntro } from "@/components/v4/ui";
import { PEOPLE } from "@/content/site";
import { PARTNERS_INTRO } from "@/content/v4";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Partners and Advisors",
  description: "Decades of people leadership, business strategy and technology expertise, working together so your people grow stronger.",
  path: "/partners-and-advisors",
});

export default function V4Partners() {
  return (
    <>
      <PageIntro
        eyebrow="Partners & advisors"
        title={
          <>
            One point of contact. <span className="acc">Trusted specialists.</span>
          </>
        }
        lead={PARTNERS_INTRO}
      >
        <BookPill />
      </PageIntro>
      <section className="s-gray sec" aria-label="People">
        <div className="wrap space-y-5">
          {PEOPLE.map((p, i) => (
            <article key={p.slug} id={p.slug} className="tile tile-white grid gap-0 md:grid-cols-12" data-fade="">
              <div className={`relative min-h-[320px] md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={p.photo} alt={p.name} width={900} height={1125} sizes="(min-width: 768px) 40vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="p-8 md:col-span-7 md:p-12">
                <p className="t-small sub font-semibold">{p.role}</p>
                <h2 className="t-2 mt-2">{p.name}</h2>
                <div className="sub mt-6 space-y-4">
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

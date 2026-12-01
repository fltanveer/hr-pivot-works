import Image from "next/image";
import { ClosingRing } from "@/components/v5/sections";
import { BookBtn, Chip, PageHero } from "@/components/v5/ui";
import { PEOPLE } from "@/content/site";
import { PARTNERS_INTRO } from "@/content/v2";
import { BRAND_SHAPES } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Partners and Advisors",
  description: "Decades of people leadership, business strategy and technology expertise, working together so your people grow stronger.",
  path: "/partners-and-advisors",
});

export default function V5Partners() {
  return (
    <>
      <PageHero eyebrow="Partners & advisors" claim="You work with Prue." proof="Specialists when you need them." lead={PARTNERS_INTRO}>
        <BookBtn />
      </PageHero>
      <section className="pb-[clamp(80px,10vw,150px)]" aria-label="People">
        <div className="wrap space-y-4">
          {PEOPLE.map((p, i) => (
            <article key={p.slug} id={p.slug} className={`${i === 0 ? "card-dark" : "card"} grid scroll-mt-28 gap-8 overflow-hidden p-4 md:p-6 lg:grid-cols-12`} data-rise="">
              <div className="aspect-[4/5] overflow-hidden rounded-[20px] lg:col-span-4" style={{ background: BRAND_SHAPES[i % BRAND_SHAPES.length] }}>
                <Image src={p.photo} alt={p.name} width={900} height={1125} sizes="(min-width: 1024px) 30vw, 100vw" className="size-full object-cover" />
              </div>
              <div className="py-2 lg:col-span-7 lg:col-start-6 lg:py-6">
                <Chip className={i === 0 ? "!border-white/15 !bg-white/10 !text-white" : ""}>{i === 0 ? "Founder" : "Advisor"}</Chip>
                <h2 className="heading mt-5">{p.name}</h2>
                <p className={`mt-2 text-[14px] font-semibold ${i === 0 ? "text-[var(--cyan)]" : "proof"}`}>{p.role}</p>
                <div className={`mt-6 space-y-4 text-[15.5px] ${i === 0 ? "text-[#c7daf0]" : "muted"}`}>
                  {p.paragraphs.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ClosingRing />
    </>
  );
}

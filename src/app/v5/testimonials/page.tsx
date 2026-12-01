import Image from "next/image";
import { ClosingRing } from "@/components/v5/sections";
import { BookBtn, Chip, PageHero, ProofHead } from "@/components/v5/ui";
import { IN_MEMORY, TESTIMONIALS } from "@/content/site";
import { STORY_LABEL } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Testimonials: What Leaders Say About Prue Sinclair",
  description: "What founders, CEOs and colleagues say about working with Prue Sinclair of HR Pivot Works.",
  path: "/testimonials",
});

export default function V5Testimonials() {
  return (
    <>
      <PageHero eyebrow="Testimonials" claim="What leaders say," proof="in their own words.">
        <BookBtn />
      </PageHero>
      <section className="pb-[clamp(80px,10vw,150px)]" aria-label="Testimonials">
        <div className="wrap space-y-4">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card grid gap-8 p-7 md:p-10 lg:grid-cols-12" data-rise="">
              <figcaption className="flex items-center gap-4 self-start lg:col-span-4 lg:flex-col lg:items-start">
                {t.photo && <Image src={t.photo} alt="" width={160} height={160} className="size-16 rounded-full object-cover lg:size-24" />}
                <span>
                  <span className="title block">{t.name}</span>
                  <span className="muted mt-1 block text-[13.5px]">{t.role}</span>
                  <Chip className="mt-4">{STORY_LABEL[t.name]}</Chip>
                </span>
              </figcaption>
              <blockquote className="text-[clamp(18px,1.6vw,22px)] leading-[1.55] text-[var(--ink)] lg:col-span-8">“{t.full}”</blockquote>
            </figure>
          ))}
        </div>
      </section>
      <section className="sec s-mist" aria-labelledby="memory-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Chip>In memory</Chip>
            <ProofHead id="memory-title" claim="In loving memory" proof="of John E. McCray" className="d-l mt-6" />
          </div>
          <div className="body-l space-y-5 lg:col-span-6 lg:col-start-7" data-rise="">
            {IN_MEMORY.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="font-semibold text-[var(--ink)]">{IN_MEMORY.signoff}</p>
          </div>
        </div>
      </section>
      <ClosingRing />
    </>
  );
}

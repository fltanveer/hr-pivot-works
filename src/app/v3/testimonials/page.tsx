import Image from "next/image";
import { FinalCta } from "@/components/v3/sections";
import { BookBtn, Eyebrow, PageHead, Tonal } from "@/components/v3/ui";
import { IN_MEMORY, TESTIMONIALS } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Testimonials: What Leaders Say About Prue Sinclair",
  description: "What founders, CEOs and colleagues say about working with Prue Sinclair of HR Pivot Works.",
  path: "/testimonials",
});

export default function V3Testimonials() {
  return (
    <>
      <PageHead eyebrow="Testimonials" l1="In their" l2="own words.">
        <BookBtn />
      </PageHead>
      <section className="sec pt-0" aria-label="Testimonials">
        <div className="wrap space-y-4">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="glass grid gap-8 p-8 md:p-12 lg:grid-cols-12" data-up="">
              <figcaption className="flex items-center gap-4 self-start lg:col-span-4">
                {t.photo && <Image src={t.photo} alt="" width={160} height={160} className="size-16 rounded-full object-cover" />}
                <span>
                  <span className="block text-[17px] font-medium">{t.name}</span>
                  <span className="mute mt-1 block text-[13px]">{t.role}</span>
                </span>
              </figcaption>
              <blockquote className="text-[clamp(19px,1.7vw,24px)] leading-[1.45] tracking-[-0.015em] lg:col-span-8">“{t.full}”</blockquote>
            </figure>
          ))}
        </div>
      </section>
      <section className="paper sec" aria-labelledby="memory-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>In memory</Eyebrow>
            <Tonal id="memory-title" l1="In loving memory" l2="of John E. McCray" className="disp mt-5" />
          </div>
          <div className="body-lg dim space-y-5 lg:col-span-6 lg:col-start-7" data-up="">
            {IN_MEMORY.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="font-medium text-[var(--paper-text)]">{IN_MEMORY.signoff}</p>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

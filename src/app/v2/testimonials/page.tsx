import Image from "next/image";
import { BookBtn, Label, Lines, PageHead } from "@/components/v2/ui";
import { IN_MEMORY, TESTIMONIALS } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Testimonials: What Leaders Say About Prue Sinclair",
  description: "What founders, CEOs and colleagues say about working with Prue Sinclair of HR Pivot Works.",
  path: "/testimonials",
});

export default function V2Testimonials() {
  return (
    <>
      <PageHead label="Testimonials" lines={["In their", <span key="h" className="hl">own words.</span>]}>
        <BookBtn />
      </PageHead>
      <section className="bone sec" aria-label="Testimonials">
        <div className="wrap space-y-28">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="grid gap-10 border-t border-[var(--line)] pt-12 lg:grid-cols-12">
              <figcaption className="flex items-center gap-5 self-start lg:col-span-4 lg:flex-col lg:items-start">
                {t.photo && <Image src={t.photo} alt="" width={240} height={240} className="size-20 rounded-full object-cover grayscale lg:size-40" />}
                <span>
                  <span className="block text-xl font-semibold">{t.name}</span>
                  <span className="muted mt-1 block max-w-[36ch] text-sm">{t.role}</span>
                </span>
              </figcaption>
              <blockquote className="text-[clamp(22px,2.2vw,34px)] leading-[1.3] font-medium tracking-[-0.015em] lg:col-span-8" data-rise="">
                “{t.full}”
              </blockquote>
            </figure>
          ))}
        </div>
      </section>
      <section className="night sec" aria-labelledby="memory-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label className="text-[var(--on-night-2)]">In memory</Label>
            <Lines id="memory-title" className="d d-l mt-6" lines={[IN_MEMORY.title]} />
          </div>
          <div className="body-l space-y-5 text-[var(--on-night-2)] lg:col-span-6 lg:col-start-7" data-rise="">
            {IN_MEMORY.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="text-[var(--on-night)]">{IN_MEMORY.signoff}</p>
          </div>
        </div>
      </section>
    </>
  );
}

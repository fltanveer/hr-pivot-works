import Image from "next/image";
import { BookPill, PageIntro } from "@/components/v4/ui";
import { IN_MEMORY, TESTIMONIALS } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Testimonials: What Leaders Say About Prue Sinclair",
  description: "What founders, CEOs and colleagues say about working with Prue Sinclair of HR Pivot Works.",
  path: "/testimonials",
});

export default function V4Testimonials() {
  return (
    <>
      <PageIntro
        eyebrow="Testimonials"
        title={
          <>
            In their <span className="acc">own words.</span>
          </>
        }
      >
        <BookPill />
      </PageIntro>
      <section className="s-gray sec" aria-label="Testimonials">
        <div className="wrap space-y-5">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="tile tile-white p-8 md:p-14" data-fade="">
              <blockquote className="t-3 !font-medium">“{t.full}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                {t.photo && <Image src={t.photo} alt="" width={120} height={120} className="size-14 rounded-full object-cover" />}
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="t-small sub block max-w-[60ch]">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="s-dark sec" aria-labelledby="memory-title">
        <div className="wrap max-w-[760px] text-center">
          <h2 id="memory-title" className="t-2" data-fade="">
            {IN_MEMORY.title}
          </h2>
          <div className="t-body-l sub mt-8 space-y-5" data-fade="">
            {IN_MEMORY.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="text-[var(--on-dark)]">{IN_MEMORY.signoff}</p>
          </div>
        </div>
      </section>
    </>
  );
}

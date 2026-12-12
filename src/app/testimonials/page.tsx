import { HeroScene } from "@/components/iso/scenes";
import Image from "next/image";
import { ClosingCta } from "@/components/sections/shared";
import { BookButton, JsonLd, PageHero } from "@/components/site/ui";
import { IN_MEMORY, TESTIMONIALS } from "@/content/site";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Testimonials: What Leaders Say About Prue Sinclair",
  description: "What founders, CEOs and colleagues say about working with Prue Sinclair of HR Pivot Works.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Testimonials", path: "/testimonials" }])} />
      <PageHero
        trail={[{ name: "Testimonials" }]}
        eyebrow="Testimonials"
        title={
          <>
            What leaders and colleagues <em>say about Prue.</em>
          </>
        }
        figure={<HeroScene name="testimonials" />}
      >
        <BookButton />
      </PageHero>

      <section className="section" aria-label="Testimonials">
        <div className="container-site max-w-[980px]">
          <ul className="space-y-16 lg:space-y-20">
            {TESTIMONIALS.map((t) => (
              <li key={t.name} data-reveal>
                <figure>
                  <blockquote className="display text-2xl leading-snug text-navy-900 md:text-[2rem] md:leading-[1.3]">
                    <p>“{t.full}”</p>
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-4">
                    {t.photo && <Image src={t.photo} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />}
                    <div>
                      <p className="font-semibold text-navy-900">{t.name}</p>
                      <p className="text-sm text-navy-600">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="memory-title">
        <div className="container-site max-w-[760px]">
          <h2 id="memory-title" className="display text-4xl md:text-5xl" data-reveal>
            {IN_MEMORY.title}
          </h2>
          <div className="mt-8 space-y-5 text-lg" data-reveal>
            {IN_MEMORY.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="display text-2xl text-navy-900">{IN_MEMORY.signoff}</p>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}

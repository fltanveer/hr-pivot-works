import { HeroScene } from "@/components/iso/scenes";
import Image from "next/image";
import { ClosingCta, FaqSection, SectionHead, ServiceRows, TestimonialsSection } from "@/components/sections/shared";
import { ArrowLink, BookButton, JsonLd, PageHero } from "@/components/site/ui";
import { AUDIENCES } from "@/content/site";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Who I Work With: Founders, Business Owners, CEOs & Boards",
  description:
    "Experienced advice for founders, business owners, CEOs, family enterprises, investors and executive teams facing difficult business and people decisions.",
  path: "/who-i-work-with",
});

const FAQ_INDEXES = [5, 2, 7];

export default function WhoIWorkWithPage() {
  return (
    <>
      <JsonLd data={[faqLd(FAQ_INDEXES), breadcrumbLd([{ name: "Who I Work With", path: "/who-i-work-with" }])]} />
      <PageHero
        trail={[{ name: "Who I Work With" }]}
        eyebrow="Who I work with"
        title={
          <>
            Experienced advice for the people making <em>difficult business decisions.</em>
          </>
        }
        lead="I work alongside founders, CEOs, business owners, family enterprises, investors, and executive teams navigating growth, leadership challenges, organizational change, and complex workforce decisions."
        figure={<HeroScene name="street" />}
      >
        <BookButton />
      </PageHero>

      <section className="section" aria-labelledby="exp-title">
        <div className="container-site">
          <SectionHead id="exp-title" eyebrow="My experience includes" title="Founders, families and investors" />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {AUDIENCES.map((a) => (
              <li key={a.title} className="card p-6 md:p-8" data-reveal>
                <h3 className="display text-2xl md:text-3xl">{a.title}</h3>
                <p className="mt-4 text-navy-700">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="size-title">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Image
            src="/images/blocks.webp"
            alt="A tower of pale wooden blocks resting on a single teal block"
            width={768}
            height={1024}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/5] w-full max-w-[480px] rounded-2xl object-cover"
            data-reveal="fade"
          />
          <div>
            <h2 id="size-title" className="display text-4xl md:text-5xl" data-reveal>
              Whether you have 5 employees <em>or 200.</em>
            </h2>
            <div className="mt-6 space-y-5 text-lg" data-reveal>
              <p>
                Small and growing businesses are a central focus of our work. You face important decisions about your people, leadership, operations,
                and future growth.
              </p>
              <p>
                You may not need a full-time executive or a large consulting firm. Sometimes you simply need someone experienced who understands your
                challenges and can help you move forward.
              </p>
            </div>
            <div className="mt-8" data-reveal>
              <ArrowLink href="/how-i-work">How I work</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="svc-title">
        <div className="container-site">
          <SectionHead id="svc-title" eyebrow="Services" title="What I can help with" aside={<ArrowLink href="/services">All services</ArrowLink>} />
          <div className="mt-10">
            <ServiceRows />
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <FaqSection indexes={FAQ_INDEXES} />
      <ClosingCta />
    </>
  );
}

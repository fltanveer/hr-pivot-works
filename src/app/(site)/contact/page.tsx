import { HeroScene } from "@/components/iso/scenes";
import Image from "next/image";
import { ContactForm } from "@/components/sections/Forms";
import { FaqSection } from "@/components/sections/shared";
import { BookButton, Check, JsonLd, PageHero } from "@/components/site/ui";
import { CTA, SITE } from "@/content/site";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact HR Pivot Works | Naples, Florida",
  description:
    "Contact Prue Sinclair at HR Pivot Works, or book a complimentary, confidential 30-minute conversation about your people, leadership or AI plans.",
  path: "/contact",
});

const FAQ_INDEXES = [6, 7, 5];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[faqLd(FAQ_INDEXES), breadcrumbLd([{ name: "Contact", path: "/contact" }])]} />
      <PageHero
        trail={[{ name: "Contact" }]}
        eyebrow="Contact"
        title={
          <>
            Not sure where to start? <em>Let’s talk.</em>
          </>
        }
        lead="You don’t need to have all the answers. Sometimes an experienced, independent perspective is the best place to begin."
        figure={<HeroScene name="contact" />}
      />

      <section className="section" aria-label="Ways to get in touch">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="card overflow-hidden" data-reveal>
              <Image
                src="/images/conversation.webp"
                alt="Two navy armchairs angled toward each other beside a small table with two cups"
                width={1024}
                height={576}
                loading="eager"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-6 md:p-8">
                <h2 className="display text-3xl md:text-4xl">Book a conversation</h2>
                <p className="mt-3 text-navy-700">Pick a time that suits you.</p>
                <ul className="mt-5 space-y-2 text-navy-800">
                  {["30 minutes", "Complimentary", "Confidential, with no commitment"].map((x) => (
                    <li key={x} className="flex gap-3">
                      <Check className="mt-1 text-teal-600" />
                      {x}
                    </li>
                  ))}
                </ul>
                <BookButton label={CTA.full} className="mt-7 w-full" />
              </div>
            </div>

            <dl className="mt-8 grid gap-6 sm:grid-cols-2" data-reveal>
              <div>
                <dt className="text-sm font-semibold text-navy-900">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${SITE.email}`} className="text-teal-700 underline underline-offset-4">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-navy-900">Office</dt>
                <dd className="mt-1 text-navy-700">
                  {SITE.address.street}
                  <br />
                  {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-navy-900">LinkedIn</dt>
                <dd className="mt-1">
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline underline-offset-4">
                    Prudence “Prue” Sinclair<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-navy-900">X</dt>
                <dd className="mt-1">
                  <a href={SITE.x} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline underline-offset-4">
                    Follow Prue on X<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="display text-3xl md:text-4xl" data-reveal>
              Or send a message
            </h2>
            <p className="mt-3 text-navy-700" data-reveal>
              Prefer to write first? Send a note and Prue will reply.
            </p>
            <div className="mt-8" data-reveal>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <FaqSection indexes={FAQ_INDEXES} title={<>Before <em>we talk.</em></>} />
    </>
  );
}

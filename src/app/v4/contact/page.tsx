import { ContactForm } from "@/components/v4/ContactForm";
import { Faq } from "@/components/v4/sections";
import { BookPill, More, Pic } from "@/components/v4/ui";
import { CTA, SITE } from "@/content/site";
import { CONTACT_INTRO, IMG } from "@/content/v4";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact HR Pivot Works | Naples, Florida",
  description:
    "Contact Prue Sinclair at HR Pivot Works, or book a complimentary, confidential 30-minute conversation about your people, leadership or AI plans.",
  path: "/contact",
});

export default function V4Contact() {
  return (
    <>
      <section className="s-bg pt-16 pb-16 text-center md:pt-24" aria-labelledby="contact-title">
        <div className="wrap">
          <p className="t-eyebrow sub" data-hero="">
            Contact
          </p>
          <h1 id="contact-title" className="t-hero mx-auto mt-4 max-w-[14ch]" data-hero="">
            Talk to <span className="acc">Prue.</span>
          </h1>
          <p className="t-lead sub mx-auto mt-6 max-w-[34ch]" data-hero="">
            {CONTACT_INTRO}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3" data-hero="">
            <BookPill label={CTA.full} />
            <p className="t-small sub">{CTA.note}</p>
          </div>
        </div>
      </section>

      <section className="s-gray sec" aria-label="Send a message">
        <div className="wrap grid gap-5 md:grid-cols-12">
          <div className="tile tile-white p-8 md:col-span-7 md:p-12" data-fade="">
            <h2 className="t-2">Send a message.</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <div className="flex flex-col gap-5 md:col-span-5">
            <dl className="tile tile-white space-y-6 p-8 md:p-10" data-fade="">
              <div>
                <dt className="t-small sub">Email</dt>
                <dd className="mt-1">
                  <More href={`mailto:${SITE.email}`} external>
                    {SITE.email}
                  </More>
                </dd>
              </div>
              <div>
                <dt className="t-small sub">Office</dt>
                <dd className="mt-1 font-semibold">
                  {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
                </dd>
              </div>
              <div>
                <dt className="t-small sub">Based in</dt>
                <dd className="mt-1 font-semibold">{SITE.areas.join(" and ")}</dd>
              </div>
            </dl>
            <Pic image={IMG.cups} className="aspect-[4/3] flex-1" zoom sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
        </div>
      </section>
      <Faq indexes={[0, 6, 7]} />
    </>
  );
}

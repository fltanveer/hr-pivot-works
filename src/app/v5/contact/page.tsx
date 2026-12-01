import { ContactForm } from "@/components/v5/ContactForm";
import { Faq } from "@/components/v5/sections";
import { BookBtn, Chip, Photo, ProofHead } from "@/components/v5/ui";
import { CTA, SITE } from "@/content/site";
import { CONTACT_INTRO } from "@/content/v2";
import { IMG } from "@/content/v5";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact HR Pivot Works | Naples, Florida",
  description:
    "Contact Prue Sinclair at HR Pivot Works, or book a complimentary, confidential 30-minute conversation about your people, leadership or AI plans.",
  path: "/contact",
});

export default function V5Contact() {
  return (
    <>
      <section className="pt-40 pb-24 md:pt-48" aria-labelledby="contact-title">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Chip>Contact</Chip>
            <ProofHead as="h1" id="contact-title" claim="Start with a conversation." proof="30 minutes, on us." className="d-xl mt-6" />
            <p className="body-l muted mt-8" data-rise="">
              {CONTACT_INTRO}
            </p>
            <div className="mt-8" data-rise="">
              <BookBtn label={CTA.full} />
            </div>
            <dl className="mt-12 grid gap-3 sm:grid-cols-2">
              <div className="card p-5" data-rise="">
                <dt className="eyebrow">Email</dt>
                <dd className="mt-2 font-semibold text-[var(--ink)]">
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </dd>
              </div>
              <div className="card p-5" data-rise="">
                <dt className="eyebrow">Office</dt>
                <dd className="mt-2 font-semibold text-[var(--ink)]">
                  {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="card p-6 md:p-8" data-rise="">
              <p className="title">Send a message</p>
              <p className="muted mt-1 mb-6 text-[14px]">Prue replies personally.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <div className="wrap pb-24">
        <Photo image={IMG.walk} className="aspect-[16/7]" pins={[{ label: SITE.areas.join(" · "), mark: "FL", color: "#aaebed", style: { bottom: "8%", left: "4%" } }]} />
      </div>
      <Faq indexes={[0, 6, 7]} />
    </>
  );
}

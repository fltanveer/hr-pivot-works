import { ContactForm } from "@/components/v2/ContactForm";
import { Faq } from "@/components/v2/sections";
import { BookBtn, Frame, Label, Lines } from "@/components/v2/ui";
import { CTA, SITE } from "@/content/site";
import { CONTACT_INTRO, IMG } from "@/content/v2";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact HR Pivot Works | Naples, Florida",
  description:
    "Contact Prue Sinclair at HR Pivot Works, or book a complimentary, confidential 30-minute conversation about your people, leadership or AI plans.",
  path: "/contact",
});

export default function V2Contact() {
  return (
    <>
      <section className="night relative overflow-hidden pt-40 pb-24 md:pt-52" aria-labelledby="contact-title">
        <div className="wrap">
          <Label className="text-[var(--on-night-2)]">Contact</Label>
          <Lines as="h1" id="contact-title" className="d d-xl mt-8" lines={["Start with", <span key="h" className="hl">a conversation.</span>]} />
          <div className="mt-16 grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5" data-rise="">
              <p className="lede">{CONTACT_INTRO}</p>
              <div className="mt-10">
                <BookBtn label={CTA.full} />
                <p className="mt-4 text-sm text-[var(--on-night-2)]">{CTA.note}</p>
              </div>
              <dl className="mt-14 space-y-6">
                <div>
                  <dt className="label text-[var(--on-night-2)]">Email</dt>
                  <dd className="mt-1 text-xl">
                    <a href={`mailto:${SITE.email}`} className="ghost">
                      {SITE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label text-[var(--on-night-2)]">Office</dt>
                  <dd className="mt-1 text-xl">
                    {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
                  </dd>
                </div>
                <div>
                  <dt className="label text-[var(--on-night-2)]">Based in</dt>
                  <dd className="mt-1 text-xl">{SITE.areas.join(" and ")}</dd>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <Frame image={IMG.contact} className="aspect-[16/7] w-full" />
      <Faq indexes={[0, 6, 7]} />
    </>
  );
}

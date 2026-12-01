import { ContactForm } from "@/components/v3/ContactForm";
import { Faq } from "@/components/v3/sections";
import { Bloom, BookBtn, Eyebrow, Pic, Tonal } from "@/components/v3/ui";
import { CTA, SITE } from "@/content/site";
import { CONTACT_INTRO } from "@/content/v2";
import { IMG } from "@/content/v3";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact HR Pivot Works | Naples, Florida",
  description:
    "Contact Prue Sinclair at HR Pivot Works, or book a complimentary, confidential 30-minute conversation about your people, leadership or AI plans.",
  path: "/contact",
});

export default function V3Contact() {
  return (
    <>
      <section className="spot grain relative overflow-clip pt-44 pb-24 md:pt-52" aria-labelledby="contact-title">
        <Bloom className="-top-80 -left-40" size={800} />
        <div className="wrap relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Contact</Eyebrow>
            <Tonal as="h1" id="contact-title" l1="Start with" l2="a conversation." className="disp mt-6 !text-[clamp(44px,5.6vw,84px)]" />
            <p className="body-lg dim mt-8 max-w-[44ch]" data-up="">
              {CONTACT_INTRO}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4" data-up="">
              <BookBtn label={CTA.full} />
            </div>
            <p className="mute mt-3 text-[13px]">{CTA.note}</p>
            <dl className="mt-12 grid gap-3 sm:grid-cols-2">
              <div className="card p-5" data-up="">
                <dt className="mono">Email</dt>
                <dd className="mt-2 font-medium">
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </dd>
              </div>
              <div className="card p-5" data-up="">
                <dt className="mono">Office</dt>
                <dd className="mt-2 font-medium">
                  {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="glass p-6 md:p-8" data-up="">
              <p className="h3">Send a message</p>
              <p className="mute mt-1 mb-6 text-[14px]">Prue replies personally.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <div className="wrap pb-24">
        <Pic image={IMG.horizon} className="aspect-[16/7] !rounded-[28px]" />
      </div>
      <Faq indexes={[0, 6, 7]} />
    </>
  );
}

import Image from "next/image";
import { ClosingCta, ProcessSteps, SectionHead, TestimonialsSection, Statement } from "@/components/sections/shared";
import { ArrowLink, BookButton, Check, JsonLd, PageHero } from "@/components/site/ui";
import { CREDENTIALS, HOW_I_HELP, SITE } from "@/content/site";
import { breadcrumbLd, pageMeta, personLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Prue Sinclair",
  description:
    "Meet Prue Sinclair, founder of HR Pivot Works. 25+ years working with founders, CEOs and boards on people, leadership and business change.",
  path: "/about",
});

const STORY = [
  {
    title: "Why the human side of business matters",
    paragraphs: [
      "After more than 25 years navigating mergers, restructurings, leadership transitions, and organizational change, I’ve learned that even the best business strategy can fail when the human side is overlooked.",
      "I’ve always said the three most important things during corporate change are communication, communication, and communication. Yet, in my experience, it’s often the one thing organizations don’t do particularly well.",
      "Leadership may spend months planning a change, but employees are often hearing about it for the first time. Uncertainty creates fear, rumors spread, and trust can quickly disappear.",
      "People want to understand what’s happening, how it affects them, and whether their voices matter. They deserve honesty, respect, and the opportunity to be heard.",
      "As AI reshapes the workplace, this becomes even more important. We need to understand the people doing the work before we start redesigning their jobs or introducing technology.",
    ],
  },
  {
    title: "My approach starts with listening, not technology",
    paragraphs: [
      "Before anyone talks about tools, I find out what your people actually do every day. Which work is repetitive? What drains their time? Where are they capable of more?",
      "Then we redesign roles so AI takes the tedious tasks and your people do the work that needs judgment, relationships and creativity. Done well, this makes the business work better. It also builds a stronger culture, because people feel heard, grow in their roles and become more engaged.",
    ],
  },
  {
    title: "How it’s communicated matters most",
    paragraphs: [
      "When AI comes up, employees hear one question: “Is my job safe?” I help leaders have that conversation honestly and with care, so people feel safe, listened to and part of what’s next instead of afraid of it.",
      "I believe technology should support better decisions, not replace experienced judgment or human understanding.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[personLd, breadcrumbLd([{ name: "About", path: "/about" }])]} />
      <PageHero
        trail={[{ name: "About" }]}
        eyebrow="About Prue Sinclair"
        title={
          <>
            Experienced judgment. Independent thinking. <em>Real-world solutions.</em>
          </>
        }
        lead="I’m Prue Sinclair, founder of HR Pivot Works."
        figure={
          <Image
            src="/people/prue-sinclair.webp"
            alt="Prue Sinclair, founder of HR Pivot Works"
            width={1000}
            height={1000}
            loading="eager"
            sizes="(min-width: 1024px) 420px, 100vw"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />
        }
      >
        <BookButton />
      </PageHero>

      <section className="section" aria-labelledby="who-title" id="prue-sinclair">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="who-title" className="display text-4xl md:text-5xl" data-reveal>
              Who <em>I am</em>
            </h2>
          </div>
          <div className="space-y-5 text-lg lg:col-span-7 lg:col-start-6" data-reveal>
            <p>
              I grew up in New Zealand and have built a global career working with companies in Boston, New York, London, Europe, Hong Kong,
              China, Australia and Canada. For more than 25 years, I’ve partnered with founder-led, family-owned and investor-backed companies
              at the moments that matter most.
            </p>
            <p>
              I’ve guided founders, CEOs, business owners and boards through their toughest people decisions: rapid growth, mergers,
              restructuring, leadership conflict and turnarounds. Today, I lead them through the biggest shift yet: responsible AI workforce
              transformation.
            </p>
          </div>
        </div>
      </section>

      <Statement
        label="What Prue believes"
        image="/images/statement-glow.webp"
        text="Communication isn’t just about talking to your people."
        emphasis="It’s about listening to them."
      />

      <section className="section" aria-label="Prue’s perspective">
        <div className="container-site space-y-16 lg:space-y-24">
          {STORY.map((block) => (
            <div key={block.title} className="grid gap-6 lg:grid-cols-12">
              <h2 className="display text-3xl md:text-4xl lg:col-span-4" data-reveal>
                {block.title}
              </h2>
              <div className="space-y-5 text-lg lg:col-span-7 lg:col-start-6" data-reveal>
                {block.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="together-title">
        <div className="container-site">
          <SectionHead
            id="together-title"
            eyebrow="What working together looks like"
            title={
              <>
                I listen. I think strategically. <em>I get things done.</em>
              </>
            }
            lead="My work is personal, practical and confidential. I don’t arrive with predetermined solutions or layers of consultants."
            aside={<ArrowLink href="/how-i-work">How I work</ArrowLink>}
          />
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="help-title">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="help-title" className="display text-4xl md:text-5xl" data-reveal>
              How <em>I help</em>
            </h2>
            <ul className="mt-8 border-t border-line">
              {HOW_I_HELP.map((h) => (
                <li key={h} className="flex gap-3 border-b border-line py-4 text-lg text-navy-800" data-reveal>
                  <Check className="mt-1.5 text-teal-600" />
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-navy-700" data-reveal>
              <strong className="font-semibold text-navy-900">Who I work with:</strong> Founders, CEOs, business owners, family enterprises, boards,
              and private equity and venture-backed companies, nationwide and globally.
            </p>
            <div className="mt-6" data-reveal>
              <ArrowLink href="/services">See all services</ArrowLink>
            </div>
          </div>
          <div>
            <h2 className="display text-4xl md:text-5xl" data-reveal>
              Credentials
            </h2>
            <ul className="mt-8 border-t border-line">
              {CREDENTIALS.map((c) => (
                <li key={c} className="border-b border-line py-4 text-lg text-navy-800" data-reveal>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-navy-700" data-reveal>
              Connect with Prue on{" "}
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-4">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <ClosingCta body="If you’re wondering where to start with AI and your people, facing a difficult decision, or simply want an experienced independent perspective, I’d welcome a complimentary, confidential conversation." />
    </>
  );
}

import Link from "next/link";
import { Suspense } from "react";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { HeroScene } from "@/components/iso/scenes";
import { HeroWave } from "@/components/sections/HeroWave";
import { ArrowLink } from "@/components/site/ui";

// Root not-found sits outside the (site) group, so it brings the classic chrome itself.
export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Suspense>
        <Header />
      </Suspense>
      <main id="main" className="flex-1">
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-mist-wash)" }}>
      <HeroWave />
      <div className="container-site relative z-10 grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="eyebrow text-teal-700">Page not found</p>
          <h1 className="display mt-4 text-5xl md:text-6xl">
            This page has <em>moved on.</em>
          </h1>
          <p className="mt-6 max-w-[48ch] text-lg">The address may have changed when the site was rebuilt. These will get you back on track.</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/" className="btn btn-primary">
              Go to the home page
            </Link>
            <ArrowLink href="/services">Services</ArrowLink>
            <ArrowLink href="/insights">From the Field</ArrowLink>
          </div>
        </div>
        <HeroScene name="signpost" />
      </div>
    </section>
      </main>
      <Footer />
      <Suspense>
        <ScrollMotion />
      </Suspense>
    </div>
  );
}

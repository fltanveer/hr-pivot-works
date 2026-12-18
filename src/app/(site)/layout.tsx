import { Suspense } from "react";
import { BackToTop } from "@/components/site/BackToTop";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PreviewBar } from "@/components/site/PreviewBar";
import { ScrollMotion } from "@/components/site/ScrollMotion";

/** Chrome for the original (classic) design. The v2 design under /v2 has its own layout. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Suspense>
        <Header />
      </Suspense>
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <Suspense>
        <ScrollMotion />
      </Suspense>
      <Suspense>
        <PreviewBar />
      </Suspense>
    </div>
  );
}

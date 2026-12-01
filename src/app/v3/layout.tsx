import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/v3/Footer";
import { Motion } from "@/components/v3/Motion";
import { Nav } from "@/components/v3/Nav";
import "./v3.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jbmono", subsets: ["latin"], weight: ["500"], display: "swap" });

// v3 repeats the classic site's copy, so it stays out of search results to avoid duplicate content.
export const metadata: Metadata = {
  title: {
    default: "HR Pivot Works | AI won’t transform your business. Your people will.",
    template: "%s | HR Pivot Works",
  },
  robots: { index: false, follow: true },
};

export default function V3Layout({ children }: LayoutProps<"/v3">) {
  return (
    <div className={`v3 ${jakarta.variable} ${mono.variable}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-24 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:text-black"
      >
        Skip to content
      </a>
      <Suspense>
        <Nav />
      </Suspense>
      <main id="main">{children}</main>
      <Footer />
      <Suspense>
        <Motion />
      </Suspense>
    </div>
  );
}

import type { Metadata } from "next";
import { Anton, Hanken_Grotesk } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { Motion } from "@/components/v2/Motion";
import "./v2.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"], display: "swap" });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], display: "swap" });

// v2 repeats the classic site's copy, so it stays out of search results to avoid duplicate content.
export const metadata: Metadata = {
  title: {
    default: "HR Pivot Works | AI won’t transform your business. Your people will.",
    template: "%s | HR Pivot Works",
  },
  robots: { index: false, follow: true },
};

export default function V2Layout({ children }: LayoutProps<"/v2">) {
  return (
    <div className={`v2 ${anton.variable} ${hanken.variable}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-[var(--signal)] focus:px-4 focus:py-3 focus:text-[var(--signal-ink)]"
      >
        Skip to content
      </a>
      <Suspense>
        <Header />
      </Suspense>
      <main id="main">{children}</main>
      <Footer />
      <Suspense>
        <Motion />
      </Suspense>
    </div>
  );
}

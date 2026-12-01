import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/v4/Footer";
import { Header } from "@/components/v4/Header";
import { Motion } from "@/components/v4/Motion";
import "./v4.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["500", "600"], display: "swap" });

// v4 repeats the classic site's copy, so it stays out of search results to avoid duplicate content.
export const metadata: Metadata = {
  title: {
    default: "HR Pivot Works | AI won’t transform your business. Your people will.",
    template: "%s | HR Pivot Works",
  },
  robots: { index: false, follow: true },
};

export default function V4Layout({ children }: LayoutProps<"/v4">) {
  return (
    <div className={`v4 ${inter.variable} ${interTight.variable}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-14 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-[#01274e]"
      >
        Skip to content
      </a>
      <Suspense fallback={<div className="gnav" />}>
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

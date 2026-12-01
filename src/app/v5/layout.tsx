import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/v5/Footer";
import { Motion } from "@/components/v5/Motion";
import { Nav } from "@/components/v5/Nav";
import "./v5.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter5", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono5", subsets: ["latin"], weight: ["500"], display: "swap" });

// v5 repeats the classic site's copy, so it stays out of search results to avoid duplicate content.
export const metadata: Metadata = {
  title: {
    default: "HR Pivot Works | AI won’t transform your business. Your people will.",
    template: "%s | HR Pivot Works",
  },
  robots: { index: false, follow: true },
};

export default function V5Layout({ children }: LayoutProps<"/v5">) {
  return (
    <div className={`v5 ${bricolage.variable} ${inter.variable} ${mono.variable}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-24 focus:z-[70] focus:rounded-full focus:bg-[#01274e] focus:px-4 focus:py-3 focus:text-white"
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

import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Schibsted_Grotesk } from "next/font/google";
import { BookingModal } from "@/components/site/BookingModal";
import { JsonLd } from "@/components/site/ui";
import { SITE } from "@/content/site";
import { organizationLd, websiteLd } from "@/lib/seo";
import "./globals.css";

// Typefaces: Schibsted Grotesk for headlines (a firm, plain-spoken grotesk that sits well
// beside the geometric logo wordmark), Instrument Sans for everything else.
const display = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "HR Pivot Works | Leadership, People & AI Workforce Advisory",
    template: "%s | HR Pivot Works",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.founderShort, url: SITE.linkedin }],
  creator: SITE.founderShort,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: "/",
    title: "HR Pivot Works | Leadership, People & AI Workforce Advisory",
    description: SITE.description,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "HR Pivot Works. Doing nothing about AI is now the riskier choice." }],
  },
  twitter: { card: "summary_large_image", creator: "@SinclairPr64047" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#01274e",
  colorScheme: "light",
};

// Marks the document as script-capable before first paint so reveal states
// never flash. If the motion layer has not mounted within 4s, the class is
// removed again and all content shows without animation.
const MOTION_BOOT = `document.documentElement.classList.add('js');window.__motionFailsafe=setTimeout(function(){document.documentElement.classList.remove('js')},4000)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${instrument.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body>
        {children}
        <BookingModal />
        <JsonLd data={[organizationLd, websiteLd]} />
      </body>
    </html>
  );
}

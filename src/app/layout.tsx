import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Motion, motionBootScript } from "@/components/Motion";
import { SiteChrome } from "@/components/SiteChrome";
import { site } from "@/config/site";

import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/chrome.css";
import "@/styles/blocks.css";
import "@/styles/hero.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "PAN GAK HOME — Carpentry and Construction",
    template: "%s — PAN GAK HOME",
  },
  description:
    "Custom homes, renovations, decking, framing, repairs and finish carpentry for residential and commercial clients.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF8F4",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The boot script adds the `live` class before hydration, hence the suppression.
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>
        {/* Everything behind the menu and the quote drawer; made inert while either is open. */}
        <div className="pg" id="page">
          <main>{children}</main>
          <Footer />
        </div>
        <SiteChrome />
        <Motion />
      </body>
    </html>
  );
}

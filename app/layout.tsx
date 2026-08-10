import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";

// Athletic-editorial type system: characterful grotesque display,
// high-contrast serif italic for accents, refined grotesque body.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://reflexsupplements.com"),
  title: "Reflex Supplements — Your Best Starts Here",
  description:
    "Canadian sports nutrition since 1994. Protein, pre-workout, creatine, vitamins and expert advice to help you reach your fitness and athletic goals. Free Canada-wide shipping over $99.",
  keywords: ["sports nutrition", "supplements", "protein", "pre-workout", "creatine", "Reflex Supplements", "Canada"],
  openGraph: {
    title: "Reflex Supplements — Your Best Starts Here",
    description: "Canadian sports nutrition since 1994. Premium supplements, expert advice and honest pricing.",
    type: "website",
    locale: "en_CA",
    siteName: "Reflex Supplements",
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${fraunces.variable} ${hanken.variable}`}>
      <body>
        <SmoothScroll />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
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
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        <SmoothScroll />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}

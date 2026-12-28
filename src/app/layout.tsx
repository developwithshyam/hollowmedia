import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/motion/MotionProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CursorGlow from "@/components/ui/CursorGlow";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s — Hollow Media",
  },
  description: site.description,
  applicationName: "Hollow Media",
  keywords: [
    "creative studio",
    "digital studio",
    "brand identity",
    "graphic design",
    "video production",
    "photography",
    "web design",
    "web development",
    "digital marketing",
    "social media",
    "automation",
    "creative agency",
  ],
  authors: [{ name: "Hollow Media" }],
  creator: "Hollow Media",
  publisher: "Hollow Media",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Hollow Media",
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hollow Media — Ideas beyond the ordinary. Abstract chrome sculpture floating in a dark violet void.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hollow Media — Ideas beyond the ordinary. Abstract chrome sculpture floating in a dark violet void.",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#08060D",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-svh bg-void font-sans text-pearl antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-pearl focus:px-5 focus:py-3 focus:text-[13px] focus:font-medium focus:text-void"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
          <CursorGlow />
        </MotionProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}

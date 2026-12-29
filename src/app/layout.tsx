import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MotionRoot } from "@/components/MotionRoot";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { site, siteUrl } from "@/data/site";
import { organizationJsonLd } from "@/lib/seo";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.shortName} | Hajj and Umrah Packages from Karnataka`,
    template: `%s | ${site.shortName}`,
  },
  description:
    "Akbari International Tours and Travels offers Hajj 2027 and Umrah packages from Mandya, Bengaluru and Mysuru. Every Hajj is our responsibility.",
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Hajj 2027",
    "Umrah packages Bangalore",
    "Hajj packages Mandya",
    "Akbari International",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: ["/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/images/logo-mark.jpg",
    apple: "/apple-touch-icon.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#07261a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${outfit.variable} ${cormorant.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd()} />
        <MotionRoot />
        <Header />
        <main id="main" className="flex-1 pb-24">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

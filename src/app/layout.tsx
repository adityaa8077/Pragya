import type { Metadata, Viewport } from "next";
import {
  Inter,
  Playfair_Display,
  Cormorant_Garamond,
  Caveat,
  EB_Garamond,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: '--font-caveat',
  display: 'swap',
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-eb-garamond',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const viewport: Viewport = {
  themeColor: "#141414",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "For Pragya ✦ | Future Cybersecurity Expert @ Google",
  description:
    "A quiet Nocturne & Amber corner dedicated to Pragya — celebrating her cybersecurity brilliance, late-night focus, and path to Google Security engineering.",
  keywords:
    "Pragya, Google Cybersecurity, Cloud Security, Zero-Trust, Threat Intelligence, Mountain View, quiet admiration, subtle hint, Aditya",
  authors: [{ name: "Crafted with quiet admiration by Aditya" }],
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: "For Pragya ✦ | Future Cybersecurity Expert @ Google",
    description:
      "Celebrating Pragya's mission to become a Cybersecurity Expert at Google — built with genuine admiration, warmth, and a not-so-subtle hint.",
    type: "website",
    locale: "en_US",
    siteName: "For Pragya ✦",
    images: [
      {
        url: "/images/pragya/best-1.jpeg",
        width: 1200,
        height: 1500,
        alt: "Pragya — Future Cybersecurity Expert @ Google",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "For Pragya ✦ | Future Cybersecurity Expert @ Google",
    description:
      "For Pragya — Future Cybersecurity Expert at Google. Quiet admiration, warm light, and a soft hint.",
    images: ["/images/pragya/best-1.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-[#141414]">
      <body
        className={`${inter.variable} ${playfair.variable} ${cormorant.variable} ${caveat.variable} ${ebGaramond.variable} font-inter antialiased bg-[#141414] text-softIvory`}
      >
        {children}
      </body>
    </html>
  );
}

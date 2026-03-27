import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cloudify - Webflow Ecommerce website template",
  description:
    "Cloudify is a premium agency Webflow template built for creative agencies and startups. Create stunning, high-performance websites with responsive layouts, modern design, and easy customization.",
  openGraph: {
    title: "Cloudify - Webflow Ecommerce website template",
    description:
      "Cloudify is a premium agency Webflow template built for creative agencies and startups.",
    images: ["/seo/og-image.webp"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloudify - Webflow Ecommerce website template",
    description:
      "Cloudify is a premium agency Webflow template built for creative agencies and startups.",
    images: ["/seo/og-image.webp"],
  },
  icons: {
    icon: "/seo/favicon.svg",
    apple: "/seo/apple-touch-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-page text-foreground font-serif">
        {children}
      </body>
    </html>
  );
}

import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/Header";
import SkipLink from "@/components/SkipLink";
import Footer from "@/components/Footer";
import { Red_Hat_Display, Red_Hat_Text, Red_Hat_Mono } from "next/font/google";
import type { Metadata } from "next";
import "./global.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://out-of-site.com"),
  title: {
    default: "Out of Site — Independent Web Developer, Portland OR",
    template: "%s | Out of Site"
  },
  description:
    "Independent web developer based in Portland, OR. I build fast, polished websites and web apps for small businesses, startups, nonprofits, and agencies — so your business gets noticed, not your developer.",
  authors: [{ name: "Adam Smedberg", url: "https://out-of-site.com" }],
  creator: "Adam Smedberg",
  openGraph: {
    type: "website",
    url: "https://out-of-site.com",
    title: "Out of Site — Independent Web Developer, Portland OR",
    description: "I build fast, polished websites and web apps so your business gets noticed. Not your developer.",
    siteName: "Out of Site"
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: "/favicon.svg"
  }
};

const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"]
});

const redHatText = Red_Hat_Text({
  variable: "--font-red-hat-text",
  subsets: ["latin"]
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"]
});

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${redHatDisplay.variable} ${redHatText.variable} ${redHatMono.variable}`}>
      <body>
        <SkipLink />
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

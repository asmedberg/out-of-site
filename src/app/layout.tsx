import { Analytics } from "@vercel/analytics/react";
import Link from "next/link";
import MousePosProvider from "@/components/MousePosProvider";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Geist, Geist_Mono } from "next/font/google";
import "./global.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <MousePosProvider>
          <div className="container">
            <Cursor />
            <div className="content">
              <Header>
                <Link href="/" className="logo">
                  out-of-<span className="logoAccent">site</span>
                </Link>
              </Header>
              {children}
              <Footer />
            </div>
          </div>
        </MousePosProvider>
        <Analytics />
      </body>
    </html>
  );
}

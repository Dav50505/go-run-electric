import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import MobileCallButton from "@/components/layout/MobileCallButton";
import Navbar from "@/components/layout/Navbar";
import { siteConfig } from "@/lib/site";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Go-Run Electric",
  description: "Licensed electrician serving Auburn, CA and surrounding areas.",
  icons: {
    icon: "/images/Logo.png",
    shortcut: "/images/Logo.png",
    apple: "/images/Logo.png",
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
      className={`${barlowCondensed.variable} ${dmSans.variable} font-body`}
    >
      <body className="min-h-screen bg-brand-light pb-14 text-brand-dark antialiased md:pb-0">
        <Navbar />
        <main className="min-h-[calc(100vh-var(--navbar-height))]">{children}</main>
        <Footer />
        <MobileCallButton />
      </body>
    </html>
  );
}

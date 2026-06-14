import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LiveChat from "@/components/LiveChat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manga Canvas | Premium Anime Streetwear & Art",
  description: "High-contrast, minimal, and premium streetwear designed for manga fans, anime lovers, and otaku collectors. Printed on-demand with ultra-premium materials.",
  openGraph: {
    title: "Manga Canvas | Premium Anime Streetwear & Art",
    description: "High-contrast, minimal, and premium streetwear designed for manga fans, anime lovers, and otaku collectors.",
    type: "website",
    url: "https://mangacanvas.com",
    siteName: "Manga Canvas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manga Canvas | Premium Anime Streetwear & Art",
    description: "High-contrast, minimal, and premium streetwear designed for manga fans, anime lovers, and otaku collectors.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-background text-foreground min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <LiveChat />
      </body>
    </html>
  );
}

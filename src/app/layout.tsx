import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The Octagon Edge | Elite MMA Training & Gear",
    template: "%s | The Octagon Edge"
  },
  description: "Your ultimate resource for MMA training guides, expert gear reviews, and performance nutrition. Master the cage with our pro insights.",
  keywords: ["MMA training", "MMA gear reviews", "fighter nutrition", "weight cutting", "martial arts guides"],
  authors: [{ name: "The Octagon Edge Team" }],
  openGraph: {
    title: "The Octagon Edge | Elite MMA Training & Gear",
    description: "Your ultimate resource for MMA training guides, expert gear reviews, and performance nutrition.",
    type: "website",
    locale: "en_US",
    siteName: "The Octagon Edge",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-black text-zinc-900 dark:text-zinc-50">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

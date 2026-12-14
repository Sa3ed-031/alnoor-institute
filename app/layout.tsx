import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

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
    template: "%s | Al-Noor Institute", // %s is replaced by each page's own title
    default: "Al-Noor Institute", // used when a page has no title of its own (e.g. home)
  },
  description:
    "Al-Noor Training Institute — language, programming and professional skills courses.",
  metadataBase: new URL("http://localhost:3000"), // later: the real Vercel URL
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1 bg-zinc-100">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

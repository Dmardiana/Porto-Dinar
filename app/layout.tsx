import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
    default: "Dinar Mardiana — Software Developer",
    template: "%s — Dinar Mardiana",
  },
  description:
    "Portfolio of Dinar Mardiana, an Informatics Engineering student and software developer building thoughtful digital products and resilient systems.",
  keywords: [
    "Dinar Mardiana",
    "Software Developer",
    "Informatics Engineering",
    "Next.js Developer",
    "Indonesia",
  ],
  authors: [{ name: "Dinar Mardiana" }],
  creator: "Dinar Mardiana",
  openGraph: {
    title: "Dinar Mardiana — Software Developer",
    description:
      "Thoughtful software, expressive interfaces, and resilient systems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinar Mardiana — Software Developer",
    description:
      "Thoughtful software, expressive interfaces, and resilient systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

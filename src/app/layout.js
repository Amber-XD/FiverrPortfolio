import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata = {
  title: "Mykhailo — Frontend & Web Developer | Portfolio",
  description:
    "Frontend developer building fast, responsive landing pages, Next.js web apps, and pixel-perfect Figma-to-code interfaces.",
};

export default function RootLayout({ children }) {
  return (
      <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
      </html>
  );
}
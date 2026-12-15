import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({ src: "../public/fonts/geist-latin.woff2", variable: "--font-geist-sans" });

const geistMono = localFont({ src: "../public/fonts/geist-mono-latin.woff2", variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Decantum: Season I — Origins | Humanity, Redesigned",
  description: "Five lives in a world where bioengineered life is replacing natural humanity. Discover Decantum: Season I — Origins, a story-driven isometric RPG.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

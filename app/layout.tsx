import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRAVEEN VIDYA — Exam Preparation Platform",
  description:
    "Praveen Vidya: AI teacher, official paper directory, model papers and exam preparation platform for Board, JEE, NEET, CUET, SSC, UPSC, Banking & Defence exams.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4369030235953423" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4369030235953423"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-screen bg-background font-body antialiased">{children}</body>
    </html>
  );
}

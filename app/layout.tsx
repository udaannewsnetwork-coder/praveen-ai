import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRAVEEN VIDYA — Exam Preparation Platform",
  description:
    "Praveen Vidya: AI teacher, official paper directory, model papers and exam preparation platform for Board, JEE, NEET, CUET, SSC, UPSC, Banking & Defence exams.",
  verification: {
    google: "d0QEOlaMqqbpXcHmsBL9KuzRm4-Twkzo8Y0oHfjgEyU",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4369030235953423" />
        <meta name="monetag" content="420ab7c8fad406f120c3e0535f3dba09" />
        <Script
          src="https://quge5.com/88/tag.min.js"
          data-zone="324140"
          async
          data-cfasync="false"
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-screen bg-background font-body antialiased">
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4369030235953423"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TKCHWVZ05F"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', 'G-TKCHWVZ05F');`}
        </Script>
        {children}
      </body>
    </html>
  );
}

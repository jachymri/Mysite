import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const helveticaStandard = localFont({
  src: "../public/fonts/HelveticaNeue-medium.otf",
  variable: "--font-helvetica-standard",
});

const helveticaBold = localFont({
  src: "../public/fonts/HelveticaNeue-Bold.otf",
  variable: "--font-helvetica-bold",
});

const helveticaThin = localFont({
  src: "../public/fonts/HelveticaNeue-Thin.otf",
  variable: "--font-helvetica-thin",
});

export const metadata: Metadata = {
  title: "Jachym Richtrmoc",
  description: "Portfolio website for Jachym Richtrmoc.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${helveticaStandard.variable} ${helveticaBold.variable} ${helveticaThin.variable} h-full antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Blessly Chris Hanz T. Luison | Developer Portfolio",
  description:
    "Portfolio of Blessly Chris Hanz T. Luison, a first-year Computer Science student from Muntinlupa City building practical software projects.",
  keywords: [
    "Blessly Chris Hanz T. Luison",
    "amblessly",
    "computer science student",
    "software projects",
    "portfolio",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Blessly Chris Hanz T. Luison" }],
  openGraph: {
    title: "Blessly Chris Hanz T. Luison | Developer Portfolio",
    description:
      "First-year Computer Science student building practical software projects and learning through hands-on development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${bricolage.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

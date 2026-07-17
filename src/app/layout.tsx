import type { Metadata } from "next";
import { Bricolage_Grotesque, Work_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["400", "600", "700", "800"],
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Nalara Bimbel - Tumbuh Bersama, Belajar Bermakna",
  description:
    "Pendampingan belajar yang mengutamakan pemahaman konsep dan pertumbuhan karakter. Kami bantu setiap anak menemukan potensi terbaiknya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${bricolage.variable} ${workSans.variable} antialiased`}>
        <Navbar />
        <ScrollReveal />
        {children}
        <Footer />
      </body>
    </html>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Keunggulan", href: "/#keunggulan" },
    { name: "Paket", href: "/#pricing" },
    { name: "Kontak", href: "/#kontak" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
      style={
        isScrolled
          ? { backgroundColor: "rgba(233,255,219,0.85)", borderColor: "rgba(123,63,0,0.15)" }
          : {}
      }
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative h-14 w-14 transition-transform group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Nalara Logo"
                fill
                className="object-contain"
              />
            </div>
            <span
              className="text-xl font-black tracking-tight"
              style={{ color: "#7B3F00", fontFamily: "var(--font-bricolage)" }}
            >
              Nalara
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-semibold transition-colors"
                style={{
                  color: "rgba(123,63,0,0.7)",
                  fontFamily: "var(--font-work-sans)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#00A86B")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(123,63,0,0.7)")}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="https://wa.me/628112657217"
              target="_blank"
              className="hidden md:inline-flex pulse-jade items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white organic-border transition-transform hover:scale-105"
              style={{ backgroundColor: "#00A86B" }}
            >
              Daftar Sekarang
            </Link>

            <button
              className="md:hidden p-2 rounded-lg transition-colors"
              style={{ color: "#7B3F00" }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden absolute w-full px-6 py-6 shadow-lg border-t"
          style={{
            backgroundColor: "#E9FFDB",
            borderColor: "rgba(123,63,0,0.1)",
          }}
        >
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-base font-semibold py-2 transition-colors"
                style={{ color: "#7B3F00", fontFamily: "var(--font-work-sans)" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="https://wa.me/628112657217"
              target="_blank"
              className="pulse-jade w-full mt-4 py-3 rounded-full font-bold text-white text-center block"
              style={{ backgroundColor: "#00A86B" }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Daftar Sekarang
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

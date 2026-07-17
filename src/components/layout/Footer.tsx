"use client";

import Link from "next/link";
import { Globe, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="w-full rounded-t-2xl mt-20"
      style={{ backgroundColor: "#2b322d" }}
    >
      <div className="flex flex-col md:flex-row justify-between items-center px-6 py-20 max-w-[1200px] mx-auto text-center md:text-left gap-12">
        {/* Brand column */}
        <div className="space-y-4 max-w-sm">
          <div
            style={{
              fontFamily: "var(--font-bricolage)",
              fontWeight: 700,
              fontSize: "1.5rem",
              color: "#78fbb6",
            }}
          >
            Nalara Bimbel
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "#dde4dd", fontFamily: "var(--font-work-sans)" }}
          >
            Tumbuh Bersama, Belajar Bermakna. Kami percaya setiap langkah kecil
            adalah awal dari lompatan besar.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <Link
              href="https://nalara.satupintu.id"
              className="w-10 h-10 flex items-center justify-center rounded-full text-white transition-colors"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#00A86B")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)")}
            >
              <Globe className="w-5 h-5" />
            </Link>
            <Link
              href="mailto:mtiaraskinasih@gmail.com"
              className="w-10 h-10 flex items-center justify-center rounded-full text-white transition-colors"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#00A86B")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)")}
            >
              <Mail className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-4">
            <h4
              className="text-sm font-semibold"
              style={{ color: "#86f8c8", fontFamily: "var(--font-work-sans)" }}
            >
              Dukungan
            </h4>
            <ul className="space-y-2">
              {[
                ["Kebijakan Privasi", "#"],
                ["Syarat & Ketentuan", "#"],
                ["Hubungi Kami", "https://wa.me/628112657217"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm font-medium transition-colors"
                    style={{ color: "#dde4dd" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#59de9b")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#dde4dd")}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t py-8 px-6" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
        <p
          className="max-w-[1200px] mx-auto text-center text-xs"
          style={{ color: "rgba(221,228,221,0.5)", fontFamily: "var(--font-work-sans)" }}
        >
          © {new Date().getFullYear()} Nalara Bimbel. Seluruh hak cipta dilindungi undang-undang.
        </p>
      </div>
    </footer>
  );
}

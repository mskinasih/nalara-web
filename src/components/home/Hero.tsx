"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  // Mouse parallax for floating elements
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
      const floatItems = document.querySelectorAll<HTMLElement>(
        ".float-animation, .float-book"
      );
      floatItems.forEach((item) => {
        item.style.translate = `${moveX}px ${moveY}px`;
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden reveal">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12">

        {/* Left: Text Content */}
        <div className="relative z-10 space-y-6">

          {/* Headline */}
          <h1
            style={{
              fontFamily: "var(--font-bricolage)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              fontSize: "clamp(2.4rem, 4.5vw, 3.4rem)",
              color: "#7B3F00",
            }}
          >
            Tumbuh Bersama,
            <br />
            Belajar Bermakna.
          </h1>

          <p
            className="text-lg leading-relaxed"
            style={{ color: "rgba(123,63,0,0.8)", fontFamily: "var(--font-work-sans)", maxWidth: "480px" }}
          >
            Pendampingan belajar yang mengutamakan pemahaman konsep dan
            pertumbuhan karakter. Kami bantu setiap anak menemukan potensi
            terbaiknya.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              className="pulse-jade flex items-center gap-2 px-8 py-4 rounded-full organic-border font-semibold text-sm text-white hover:scale-105 transition-transform"
              style={{ backgroundColor: "#00A86B" }}
            >
              <span>Mulai Belajar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              className="px-8 py-4 rounded-full organic-border font-semibold text-sm bg-white hover:bg-[#ACE1AF] transition-colors"
              style={{ color: "#7B3F00", fontFamily: "var(--font-work-sans)" }}
            >
              Konsultasi Gratis
            </button>
          </div>
        </div>

        {/* Right: Illustration */}
        <div className="relative flex items-center justify-center min-h-[380px] md:min-h-[460px]">
          {/* Soft glow */}
          <div
            className="absolute inset-0 rounded-full blur-3xl -z-10 scale-90"
            style={{ backgroundColor: "rgba(172,225,175,0.35)" }}
          />

          {/* Student Character */}
          <div className="float-animation w-full max-w-[560px] mx-auto">
            <Image
              src="/hero-student.png"
              alt="Karakter siswa SD belajar"
              width={900}
              height={900}
              quality={100}
              className="w-full h-auto object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>

      </div>
    </section>
  );
}

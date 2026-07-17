import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Belajar di rumah jadi lebih asyik. Tentornya sabar dan cara jelasinnya gampang dimengerti. Nilai matematika aku naik drastis!",
    name: "Aditya Pratama",
    school: "SMPN 1 Surabaya",
    initial: "A",
    avatarBg: "#E9FFDB",
    elevate: false,
  },
  {
    quote:
      "Program kelompoknya seru banget! Anak saya jadi lebih semangat belajar bareng teman-temannya. Sangat terbantu dengan jadwal yang fleksibel.",
    name: "Bunda Sarah",
    school: "Wali Murid SD Al-Azhar",
    initial: "B",
    avatarBg: "#ACE1AF",
    elevate: true,
  },
  {
    quote:
      "Kurikulumnya pas banget sama sekolah. PR dan tugas jadi nggak terasa beban lagi semenjak dibimbing Nalara.",
    name: "Keisha Amira",
    school: "SDN Percobaan 2",
    initial: "K",
    avatarBg: "rgba(0,168,107,0.2)",
    elevate: false,
  },
];

export function TestimoniSection() {
  return (
    <>
      {/* Wave Divider (top) */}
      <div className="wave-divider">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
        >
          <path
            d="M0 60C120 20 240 20 360 60C480 100 600 100 720 60C840 20 960 20 1080 60C1200 100 1320 100 1440 60V120H0V60Z"
            fill="#ACE1AF"
          />
        </svg>
      </div>

      <section className="py-20 reveal" style={{ backgroundColor: "#ACE1AF" }}>
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2
              style={{
                fontFamily: "var(--font-bricolage)",
                fontWeight: 800,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#7B3F00",
              }}
            >
              Apa Kata Mereka?
            </h2>
            <div className="w-24 h-1 rounded-full mx-auto" style={{ backgroundColor: "#00A86B" }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`reveal bg-white organic-border p-8 rounded-2xl hard-soft-shadow italic${t.elevate ? " md:-translate-y-4" : ""}`}
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="flex mb-4" style={{ color: "#00A86B" }}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p
                  className="mb-6 leading-relaxed"
                  style={{ color: "rgba(123,63,0,0.8)", fontFamily: "var(--font-work-sans)" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
                    style={{ backgroundColor: t.avatarBg, color: "#00A86B" }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-bold text-[#7B3F00]" style={{ fontFamily: "var(--font-work-sans)" }}>{t.name}</p>
                    <p className="text-sm" style={{ color: "rgba(123,63,0,0.5)" }}>{t.school}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wave Divider (bottom) */}
      <div className="wave-divider">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block"
        >
          <path
            d="M0 60C120 100 240 100 360 60C480 20 600 20 720 60C840 100 960 100 1080 60C1200 20 1320 20 1440 60V0H0V60Z"
            fill="#ACE1AF"
          />
        </svg>
      </div>
    </>
  );
}

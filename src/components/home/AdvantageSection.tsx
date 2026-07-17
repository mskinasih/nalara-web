import { MapPinHouse, Calendar, Timer, Target, Check } from "lucide-react";

const advantages = [
  {
    icon: MapPinHouse,
    title: "Tentor",
    description:
      "Tentor datang ke rumah. Hemat waktu dan tenaga tanpa perlu repot mengantar-jemput.",
  },
  {
    icon: Calendar,
    title: "Jadwal Fleksibel",
    description:
      "Atur waktu belajar yang paling nyaman untuk anak Anda di rumah.",
    stagger: true,
  },
  {
    icon: Timer,
    title: "Durasi",
    description:
      "Durasi bimbingan 90 menit per pertemuan, optimal untuk fokus belajar.",
  },
  {
    icon: Target,
    title: "Belajar",
    description:
      "Belajar fokus sesuai kebutuhan siswa, menyesuaikan ritme masing-masing.",
    stagger: true,
  },
];

const reasons = [
  "Kurikulum disesuaikan dengan sekolah",
  "Konsultasi pendidikan gratis",
];

export function AdvantageSection() {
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

      <section
        className="py-20 relative overflow-hidden"
        style={{ backgroundColor: "#ACE1AF" }}
      >
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: 2×2 staggered feature cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 order-2 lg:order-1">
              {advantages.map((adv, i) => (
                <div
                  key={i}
                  className={`reveal bg-white organic-border p-8 rounded-2xl hard-soft-shadow card-hover flex flex-col h-full${
                    adv.stagger ? " sm:translate-y-8" : ""
                  }`}
                  style={{ transitionDelay: `${i * 0.15}s` }}
                >
                  <div
                    className="w-14 h-14 flex items-center justify-center rounded-xl mb-6"
                    style={{ backgroundColor: "rgba(0,168,107,0.1)" }}
                  >
                    <adv.icon
                      className="w-7 h-7"
                      style={{ color: "#00A86B" }}
                    />
                  </div>
                  <h3
                    className="text-xl font-bold text-[#7B3F00] mb-3"
                    style={{ fontFamily: "var(--font-bricolage)" }}
                  >
                    {adv.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: "rgba(123,63,0,0.7)",
                      fontFamily: "var(--font-work-sans)",
                    }}
                  >
                    {adv.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Right: Heading + checklist */}
            <div className="space-y-8 order-1 lg:order-2">
              <div className="space-y-6">
                <h2
                  className="text-[#7B3F00]"
                  style={{
                    fontFamily: "var(--font-bricolage)",
                    fontWeight: 800,
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    lineHeight: 1.1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Mengapa Memilih{" "}
                  <span style={{ color: "#00A86B" }}>Nalara</span>?
                </h2>
                <p
                  className="text-lg leading-relaxed"
                  style={{
                    color: "rgba(123,63,0,0.8)",
                    fontFamily: "var(--font-work-sans)",
                  }}
                >
                  Kami percaya setiap anak unik. Nalara memberikan pendekatan
                  personal yang membantu siswa tidak hanya pintar secara nilai,
                  tapi juga senang dalam proses belajar.
                </p>
              </div>

              <div className="space-y-4">
                {reasons.map((reason, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div
                      className="text-white rounded-full p-1 flex items-center justify-center mt-1 shrink-0"
                      style={{ backgroundColor: "#00A86B" }}
                    >
                      <Check className="w-3 h-3" />
                    </div>
                    <p
                      className="text-lg font-semibold text-[#7B3F00]"
                      style={{ fontFamily: "var(--font-bricolage)" }}
                    >
                      {reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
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

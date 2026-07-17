export function SubjectSection() {
  return (
    <section
      className="py-20 reveal"
      style={{ backgroundColor: "#E9FFDB" }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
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
            Mata Pelajaran yang Diajarkan
          </h2>
          <p
            className="text-lg leading-relaxed"
            style={{
              color: "rgba(123,63,0,0.7)",
              fontFamily: "var(--font-work-sans)",
            }}
          >
            Kurikulum kami dirancang untuk memastikan pemahaman mendalam pada
            subjek yang paling krusial bagi perkembangan akademik siswa.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Jenjang SD — with hover effect */}
          <div className="bg-white organic-border p-10 rounded-2xl hard-soft-shadow relative overflow-hidden group card-hover">
            <div
              className="absolute -right-8 -top-8 w-24 h-24 rounded-full transition-transform group-hover:scale-150 duration-500 opacity-50"
              style={{ backgroundColor: "#E9FFDB" }}
            />
            <h3
              className="text-2xl font-bold mb-4 relative z-10"
              style={{
                color: "#00A86B",
                fontFamily: "var(--font-bricolage)",
              }}
            >
              Jenjang SD
            </h3>
            <p
              className="text-lg leading-relaxed relative z-10"
              style={{
                color: "rgba(123,63,0,0.8)",
                fontFamily: "var(--font-work-sans)",
              }}
            >
              Kami mendampingi semua mata pelajaran utama untuk membantu siswa
              menguasai kurikulum sekolah secara menyeluruh.
            </p>
          </div>

          {/* Jenjang SMP — same hover effect as SD */}
          <div className="bg-white organic-border p-10 rounded-2xl hard-soft-shadow relative overflow-hidden group card-hover">
            <div
              className="absolute -right-8 -top-8 w-24 h-24 rounded-full transition-transform group-hover:scale-150 duration-500 opacity-50"
              style={{ backgroundColor: "#ACE1AF" }}
            />
            <h3
              className="text-2xl font-bold mb-4 relative z-10"
              style={{
                color: "#00A86B",
                fontFamily: "var(--font-bricolage)",
              }}
            >
              Jenjang SMP
            </h3>
            <p
              className="text-lg leading-relaxed relative z-10"
              style={{
                color: "rgba(123,63,0,0.8)",
                fontFamily: "var(--font-work-sans)",
              }}
            >
              Fokus pada mata pelajaran inti yaitu Matematika dan IPA (Ilmu
              Pengetahuan Alam) untuk persiapan akademik yang lebih kuat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

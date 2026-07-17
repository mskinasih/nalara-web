import Link from "next/link";

export function PricingSection() {
  return (
    <section className="py-20 reveal" style={{ backgroundColor: "#E9FFDB" }}>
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
            Pilihan Paket Belajar
          </h2>
          <p style={{ color: "rgba(123,63,0,0.7)", fontFamily: "var(--font-work-sans)", fontSize: "1.125rem" }}>
            Investasi terbaik untuk masa depan pendidikan buah hati Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Paket Privat */}
          <div className="bg-white organic-border p-8 rounded-2xl hard-soft-shadow flex flex-col h-full hover:scale-105 transition-transform">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full" style={{ backgroundColor: "rgba(0,168,107,0.1)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#00A86B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h3 style={{ fontFamily: "var(--font-bricolage)", fontWeight: 700, fontSize: "1.25rem", color: "#7B3F00" }}>Paket Privat</h3>
            </div>
            <div className="space-y-4 mb-8 flex-grow">
              {[["Jenjang SD", "Rp 30.000"], ["Jenjang SMP", "Rp 40.000"]].map(([label, price]) => (
                <div key={label} className="p-4 rounded-xl organic-border flex justify-between items-center" style={{ backgroundColor: "#E9FFDB" }}>
                  <span className="font-bold text-[#7B3F00]">{label}</span>
                  <span className="font-bold" style={{ color: "#00A86B" }}>{price} <span className="text-sm font-normal" style={{ color: "rgba(123,63,0,0.6)" }}>/pertemuan</span></span>
                </div>
              ))}
            </div>
            <Link href="https://wa.me/628112657217?text=Halo%20kak%20saya%20tertarik%20dengan%20paket%20Privat" target="_blank" className="pulse-jade w-full py-4 rounded-full font-bold text-white text-center block" style={{ backgroundColor: "#00A86B" }}>
              Pilih Paket Privat
            </Link>
          </div>

          {/* Paket Kelompok */}
          <div className="organic-border p-8 rounded-2xl hard-soft-shadow flex flex-col h-full hover:scale-105 transition-transform relative" style={{ backgroundColor: "#ACE1AF" }}>
            <div className="absolute -top-4 -right-4 text-white px-4 py-1 rounded-full organic-border text-sm font-bold shadow-lg" style={{ backgroundColor: "#00A86B" }}>
              LEBIH HEMAT
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full" style={{ backgroundColor: "rgba(0,168,107,0.1)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#00A86B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 style={{ fontFamily: "var(--font-bricolage)", fontWeight: 700, fontSize: "1.25rem", color: "#7B3F00" }}>Paket Kelompok</h3>
            </div>
            <div className="space-y-4 mb-4 flex-grow">
              {[["Jenjang SD", "Rp 20.000"], ["Jenjang SMP", "Rp 30.000"]].map(([label, price]) => (
                <div key={label} className="p-4 bg-white rounded-xl organic-border flex justify-between items-center">
                  <span className="font-bold text-[#7B3F00]">{label}</span>
                  <span className="font-bold" style={{ color: "#00A86B" }}>{price} <span className="text-sm font-normal" style={{ color: "rgba(123,63,0,0.6)" }}>/pertemuan</span></span>
                </div>
              ))}
            </div>
            <p className="text-sm mb-6 italic" style={{ color: "rgba(123,63,0,0.7)" }}>
              *Maksimal 4 anak per kelompok dengan jenjang dan kelas yang sama
            </p>
            <Link href="https://wa.me/628112657217?text=Halo%20kak%20saya%20tertarik%20dengan%20paket%20Kelompok" target="_blank" className="pulse-jade w-full py-4 rounded-full font-bold text-white text-center block" style={{ backgroundColor: "#00A86B" }}>
              Pilih Paket Kelompok
            </Link>
          </div>
        </div>

        <p className="text-center mt-12 font-medium" style={{ color: "rgba(123,63,0,0.6)" }}>
          *Tambahan biaya Rp 10.000,00 untuk radius lebih dari 5 km dari domisili tentor.
        </p>
      </div>
    </section>
  );
}

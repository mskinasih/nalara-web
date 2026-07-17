import Link from "next/link";
import { FilePenLine } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
    return (
        <section className="py-20 px-4 flex justify-center sticky">
            <div className="relative w-full max-w-[1152px] bg-[linear-gradient(111.08deg,_#75C79E_0%,_#A2DEC0_100%)] rounded-[40px] p-10 lg:p-20 flex flex-col items-center gap-6 shadow-[0px_25px_50px_-12px_rgba(117,199,158,0.4)] overflow-hidden isolate text-center">

                {/* Decorative Element 1 (Top Right) */}
                <div className="absolute top-[-25.5px] right-[42px] w-[280px] h-[280px] opacity-10 -rotate-[35deg] pointer-events-none flex items-center justify-center">
                    <FilePenLine className="w-[200px] h-[200px] text-white" strokeWidth={1.5} />
                </div>

                {/* Decorative Element 2 (Bottom Right) */}
                <div className="absolute top-[151.04px] right-[911.46px] w-[280px] h-[280px] opacity-10 rotate-[20deg] pointer-events-none flex items-center justify-center">
                    <FilePenLine className="w-[200px] h-[200px] text-white" strokeWidth={1.5} />
                </div>

                {/* Heading */}
                <div className="z-10 w-full max-w-[992px] flex flex-col items-center">
                    <h2 className="font-[900] text-[32px] lg:text-[48px] leading-tight lg:leading-[48px] text-white text-center font-display">
                        Siap Membantu Anak Anda Berprestasi?
                    </h2>
                </div>

                {/* Subtext */}
                <div className="z-10 w-full max-w-[672px] flex flex-col items-center">
                    <p className="font-normal text-lg lg:text-[20px] leading-relaxed lg:leading-[28px] text-white/90 text-center font-display">
                        Daftarkan buah hati Anda sekarang dan nikmati sesi konsultasi gratis dengan tim kurikulum kami.
                    </p>
                </div>

                {/* Button */}
                <div className="z-10 w-full max-w-[992px] flex justify-center pt-4">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-white/0 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] rounded-2xl"></div>
                        <Button
                            asChild
                            className="relative bg-white text-primary hover:bg-white/90 px-10 py-6 h-auto rounded-2xl font-[900] text-[20px] leading-[28px] shadow-none border-0 font-display transition-transform duration-200 active:scale-95 hover:-translate-y-1"
                        >
                            <Link
                                href="https://wa.me/628112657217?text=halo%20kak%20saya%20tertarik%20dengan%20les%20privatnya"
                                target="_blank"
                            >
                                Daftar Sekarang
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

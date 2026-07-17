"use client";

import Link from "next/link";
import Image from "next/image";
import { Home } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex-grow flex flex-col items-center justify-center px-4 py-20 bg-background min-h-[60vh]">
            <div className="max-w-3xl w-full text-center space-y-8">
                {/* 404 Image */}
                <div className="relative mx-auto w-64 h-64 md:w-96 md:h-96 flex items-center justify-center">
                    <Image
                        alt="404 Not Found"
                        src="/notfound.png"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Error Message */}
                <div className="space-y-4">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                        Waduh, Halamannya Tidak Ditemukan!
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto font-normal leading-relaxed">
                        Sepertinya halaman yang kamu cari tidak ada atau sudah pindah. Jangan khawatir, yuk balik ke halaman utama.
                    </p>
                </div>

                {/* Action Button */}
                <div className="pt-4">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 min-w-[200px] px-8 py-4 bg-primary text-primary-foreground text-base font-bold rounded-xl shadow-lg shadow-primary/30 hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                        <Home className="w-5 h-5" />
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        </main>
    );
}

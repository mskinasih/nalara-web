
import { Baby, School, ClipboardList, Sigma } from "lucide-react";

const programs = [
    {
        title: "Les Privat SD",
        description: "Pendampingan belajar untuk semua mata pelajaran SD dengan metode menyenangkan.",
        icon: Baby,
        href: "#",
    },
    {
        title: "Les Privat SMP",
        description: "Bimbingan akademik fokus untuk siswa SMP menghadapi kurikulum yang lebih menantang.",
        icon: School,
        href: "#",
    },
    {
        title: "Persiapan Ujian",
        description: "Latihan intensif dan pembahasan soal-soal untuk menghadapi ujian sekolah.",
        icon: ClipboardList,
        href: "#",
    },
    {
        title: "Matematika Intensif",
        description: "Pendalaman konsep matematika secara mendalam untuk memperkuat logika anak.",
        icon: Sigma,
        href: "#",
    },
];

export function ProgramSection() {
    return (
        <section className="py-24 bg-background" id="program">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-black mb-4">Program Unggulan Kami</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Kami menyediakan berbagai pilihan program belajar yang disesuaikan dengan kebutuhan akademik buah hati Anda.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {programs.map((program, index) => (
                        <div
                            key={index}
                            className="group p-6 rounded-2xl bg-secondary/50 border border-transparent hover:border-primary/30 hover:bg-background hover:shadow-xl transition-all"
                        >
                            <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                <program.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{program.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                                {program.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

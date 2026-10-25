import { useRef } from "react";
import { useInView } from "framer-motion";
import { pdfFiles, profile } from "../../data/portfolio";
import { YEAR, useClock } from "../lib";
import { Magnetic, Roll, SplitText } from "../motion";
import { Arrow, Container } from "../ui";

const links = [
    { label: "WhatsApp", href: `https://wa.me/${profile.whatsapp}`, external: true },
    { label: "LinkedIn", href: profile.links.linkedin, external: true },
    { label: "GitHub", href: profile.links.github, external: true },
    { label: "CV (PDF)", href: pdfFiles.cv, download: true },
    { label: "Portfolio Book (PDF)", href: pdfFiles.book, download: true },
];

// Footer "tersingkap": isinya diam di tempat sementara halaman di atasnya bergeser pergi
const Contact = () => {
    const ref = useRef<HTMLDivElement>(null);
    const play = useInView(ref, { once: true, amount: 0.45 });
    const clock = useClock();

    return (
        <div
            ref={ref}
            id="kontak"
            data-tone="dark"
            className="relative h-[100svh]"
            style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
        >
            <div className="relative -top-[100svh] h-[200svh]">
                <div className="sticky top-0 h-[100svh]">
                    <footer className="flex h-full flex-col overflow-hidden bg-ink pb-5 pt-24 text-paper md:pb-7 md:pt-28">
                        <Container className="flex flex-1 flex-col">
                            <div className="grid grid-cols-12 gap-x-5 md:gap-x-6">
                                <p className="label col-span-12 text-paper/50 md:col-span-3">(06) Kontak</p>
                                <p className="col-span-12 mt-4 max-w-[36ch] text-[16px] leading-relaxed text-paper/60 md:col-span-4 md:col-start-4 md:mt-0">
                                    Terbuka untuk posisi kerja, magang, proyek freelance, dan kolaborasi riset atau kompetisi.
                                </p>
                            </div>

                            <h2 className="poster mt-auto pt-10 text-[13.5vw] md:text-[min(7.8vw,15svh)]">
                                <SplitText text="Punya masalah yang perlu sistem?" play={play} stagger={0.06} duration={1.1} />{" "}
                                <SplitText text="Mari ngobrol." className="text-accent" play={play} delay={0.32} stagger={0.06} duration={1.1} />
                            </h2>

                            <div className="mt-8 md:mt-12">
                                <Magnetic strength={0.12}>
                                    <a
                                        href={`mailto:${profile.email}`}
                                        data-cursor="Tulis"
                                        className="u-link text-[clamp(26px,4.4vw,78px)] font-medium leading-[1.15] tracking-[-0.04em]"
                                    >
                                        {profile.email}
                                    </a>
                                </Magnetic>
                            </div>

                            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[15px] md:mt-12">
                                {links.map((l) => (
                                    <li key={l.label}>
                                        <a
                                            href={l.href}
                                            target={l.external ? "_blank" : undefined}
                                            rel={l.external ? "noreferrer" : undefined}
                                            download={l.download || undefined}
                                            className="inline-flex items-center gap-1.5"
                                        >
                                            <Roll text={l.label} />
                                            <Arrow dir={l.download ? "down" : "up-right"} className="text-paper/45" />
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-10 grid grid-cols-2 items-center gap-y-3 border-t border-white/15 pt-5 text-[13px] text-paper/55 md:mt-14 md:grid-cols-4">
                                <span>
                                    © {YEAR} {profile.name}
                                </span>
                                <span className="justify-self-end tabular-nums md:justify-self-auto">Lumajang {clock} WIB</span>
                                <a href="/dev" className="inline-flex items-center gap-1.5 text-paper">
                                    <Roll text="Versi VS Code" />
                                    <Arrow className="text-paper/45" />
                                </a>
                                <a href="#top" className="inline-flex items-center gap-1.5 justify-self-end text-paper">
                                    <Roll text="Kembali ke atas" />
                                    <Arrow dir="up" className="text-paper/45" />
                                </a>
                            </div>
                        </Container>
                    </footer>
                </div>
            </div>
        </div>
    );
};

export default Contact;

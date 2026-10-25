import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { journey } from "../../data/portfolio";
import type { JourneyKind } from "../../data/portfolio";
import { EASE_OUT, pad } from "../lib";
import { FadeIn, Rule } from "../motion";
import { Arrow, Container, SectionHead } from "../ui";

const kindLabel: Record<JourneyKind, string> = {
    prestasi: "Prestasi",
    lomba: "Kompetisi",
    kerja: "Pekerjaan",
    pengabdian: "Pengabdian",
    kuliah: "Kuliah",
};

// Angka besar bergulir naik/turun mengikuti arah scroll
const roll: Variants = {
    enter: (dir: number) => ({ y: dir > 0 ? "100%" : "-100%" }),
    center: { y: "0%" },
    exit: (dir: number) => ({ y: dir > 0 ? "-100%" : "100%" }),
};

const Journey = ({ onOpen }: { onOpen: (slug: string) => void }) => {
    const list = useRef<HTMLOListElement>(null);
    const [{ active, dir }, setState] = useState({ active: 0, dir: 1 });

    // Baris yang melintasi tengah layar menjadi baris aktif
    useEffect(() => {
        const el = list.current;
        if (!el) return;
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (!e.isIntersecting) continue;
                    const i = Number((e.target as HTMLElement).dataset.index);
                    setState((s) => (s.active === i ? s : { active: i, dir: i > s.active ? 1 : -1 }));
                }
            },
            { rootMargin: "-45% 0px -50% 0px" },
        );
        el.querySelectorAll("[data-index]").forEach((n) => io.observe(n));
        return () => io.disconnect();
    }, []);

    const current = journey[active];

    return (
        <section id="perjalanan" data-tone="light" className="relative py-28 md:py-44">
            <Container>
                <SectionHead
                    index="03"
                    label="Perjalanan"
                    title="Rekam jejak"
                    intro="Pekerjaan, kompetisi, pendanaan, dan pengabdian, diurutkan dari yang terbaru."
                    titleClass="md:text-[12.4vw]"
                />

                <div className="mt-16 grid grid-cols-12 gap-x-5 md:mt-28 md:gap-x-6">
                    <div className="col-span-4 hidden md:block">
                        <div className="sticky top-28">
                            <div className="relative overflow-hidden">
                                <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                                    <motion.span
                                        key={active}
                                        custom={dir}
                                        variants={roll}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ duration: 0.75, ease: EASE_OUT }}
                                        className="poster block text-[13vw] tabular-nums"
                                    >
                                        {pad(active + 1)}
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                            <div className="label mt-6 flex gap-6 text-mute">
                                <span>/ {pad(journey.length)}</span>
                                <motion.span key={current.kind + active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                                    {kindLabel[current.kind]} — {current.period}
                                </motion.span>
                            </div>
                        </div>
                    </div>

                    <ol ref={list} className="col-span-12 md:col-span-8">
                        {journey.map((j, i) => {
                            const slug = j.project;
                            return (
                                <li
                                    key={j.title}
                                    data-index={i}
                                    className={`transition-opacity duration-500 ${active === i ? "" : "md:opacity-25"}`}
                                >
                                    <Rule />
                                    <FadeIn y={20} className="grid grid-cols-8 gap-x-5 py-8 md:gap-x-6 md:py-11">
                                        <div className="label col-span-8 flex justify-between text-mute md:col-span-2 md:block">
                                            <p>{j.period}</p>
                                            <p className="md:mt-2">{kindLabel[j.kind]}</p>
                                        </div>
                                        <div className="col-span-8 mt-5 md:col-span-6 md:mt-0">
                                            <h3 className="text-[clamp(24px,2.2vw,38px)] font-medium leading-[1.06] tracking-[-0.03em]">{j.title}</h3>
                                            <p className="mt-2 text-[14px] text-mute">{j.org}</p>
                                            <p className="mt-5 max-w-[58ch] text-[16px] leading-relaxed">{j.description}</p>
                                            {slug && (
                                                <button
                                                    type="button"
                                                    onClick={() => onOpen(slug)}
                                                    className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium"
                                                >
                                                    <span className="u-link">Lihat proyek</span>
                                                    <Arrow />
                                                </button>
                                            )}
                                        </div>
                                    </FadeIn>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </Container>
        </section>
    );
};

export default Journey;

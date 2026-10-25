import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { projects } from "../data/portfolio";
import type { Project } from "../data/portfolio";
import { EASE_IN_OUT, EASE_OUT, pad, useLockScroll } from "./lib";
import { Roll } from "./motion";
import { Arrow, Pill } from "./ui";

type Props = {
    project: Project | null;
    onClose: () => void;
    onNavigate: (slug: string) => void;
};

// Modal selalu terang, apa pun tema section di belakangnya
const lightTheme = { "--bg": "#ECE9E2", "--fg": "#121110" } as CSSProperties;

// ---------------------------------------------------------------- GALERI
const wipe: Variants = {
    enter: (dir: number) => ({ clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)", zIndex: 1 }),
    center: { clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 },
    exit: { zIndex: 0 },
};

const Gallery = ({ project }: { project: Project }) => {
    const images = project.images;
    const [[index, dir], setState] = useState([0, 1]);
    const go = useCallback((step: number) => setState(([i]) => [(i + step + images.length) % images.length, step]), [images.length]);
    const pick = (i: number) => setState(([cur]) => [i, i >= cur ? 1 : -1]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [go]);

    const img = images[index];
    const many = images.length > 1;

    return (
        <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-[#DCD7CC] sm:aspect-[16/10]">
                <AnimatePresence initial={false} custom={dir}>
                    <motion.div
                        key={img.src}
                        custom={dir}
                        variants={wipe}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.9, ease: EASE_IN_OUT }}
                        className="absolute inset-0 bg-[#DCD7CC]"
                    >
                        <motion.img
                            src={img.src}
                            alt={img.caption}
                            className={`absolute inset-0 m-auto ${
                                project.mobile ? "h-[90%] w-auto rounded-[12px]" : "max-h-[88%] max-w-[92%] rounded-[4px] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.45)]"
                            }`}
                            initial={{ scale: 1.06 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 1.2, ease: EASE_OUT }}
                        />
                    </motion.div>
                </AnimatePresence>
                {many && (
                    <>
                        <button
                            type="button"
                            aria-label="Gambar sebelumnya"
                            data-cursor="Sebelum"
                            onClick={() => go(-1)}
                            className="absolute inset-y-0 left-0 z-[2] w-1/2 cursor-pointer focus-visible:outline-none"
                        />
                        <button
                            type="button"
                            aria-label="Gambar berikutnya"
                            data-cursor="Lanjut"
                            onClick={() => go(1)}
                            className="absolute inset-y-0 right-0 z-[2] w-1/2 cursor-pointer focus-visible:outline-none"
                        />
                    </>
                )}
            </div>
            <figcaption className="mt-4 flex items-start justify-between gap-6 text-[14px] leading-snug">
                <span className="text-mute">{img.caption}</span>
                {many && (
                    <span className="label shrink-0 tabular-nums">
                        {pad(index + 1)} / {pad(images.length)}
                    </span>
                )}
            </figcaption>
            {many && (
                <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
                    {images.map((im, i) => (
                        <button
                            key={im.src}
                            type="button"
                            onClick={() => pick(i)}
                            aria-label={`Gambar ${i + 1}: ${im.caption}`}
                            aria-current={i === index}
                            className={`relative h-14 shrink-0 overflow-hidden rounded-[3px] bg-[#DCD7CC] transition-opacity duration-300 ${
                                project.mobile ? "w-10" : "w-24"
                            } ${i === index ? "opacity-100" : "opacity-40 hover:opacity-80"}`}
                        >
                            <img src={im.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                            {i === index && <motion.span layoutId="thumb" className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" />}
                        </button>
                    ))}
                </div>
            )}
        </figure>
    );
};

// ---------------------------------------------------------------- ISI
const Block = ({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) => (
    <div className={`border-t border-line pt-5 ${className}`}>
        <h3 className="label text-mute">{title}</h3>
        <div className="mt-5 text-[16px] leading-[1.65]">{children}</div>
    </div>
);

const Numbered = ({ items }: { items: string[] }) => (
    <ol className="space-y-3">
        {items.map((t, i) => (
            <li key={t} className="grid grid-cols-[2.2em_1fr]">
                <span className="label pt-[0.35em] text-mute">{pad(i + 1)}</span>
                <span>{t}</span>
            </li>
        ))}
    </ol>
);

const Study = ({ project, next, onNavigate }: { project: Project; next: Project; onNavigate: (slug: string) => void }) => {
    const { github, demo } = project.links;
    const facts = [
        { k: "Peran", v: project.role },
        { k: "Konteks", v: `${project.context} · ${project.org}` },
        { k: "Periode", v: project.period },
        ...(project.badge ? [{ k: "Catatan", v: project.badge }] : []),
    ];

    return (
        <div className="px-5 pb-10 pt-10 md:px-10 md:pt-14">
            <p className="label text-mute">
                {project.context} — {project.period}
            </p>
            <h2 id="studi-kasus" className="poster mt-6 text-[16vw] md:text-[9.5vw]">
                {project.title}
            </h2>

            <div className="mt-8 grid gap-10 md:mt-12 md:grid-cols-12 md:gap-6">
                <p className="text-[clamp(22px,2vw,32px)] font-medium leading-[1.15] tracking-[-0.025em] md:col-span-6">{project.subtitle}</p>
                <dl className="text-[14px] leading-snug md:col-span-5 md:col-start-8">
                    {facts.map((f) => (
                        <div key={f.k} className="grid grid-cols-[6.5em_1fr] gap-4 border-t border-line py-3">
                            <dt className="label pt-[0.2em] text-mute">{f.k}</dt>
                            <dd>{f.v}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="mt-14 md:mt-20">
                <Gallery project={project} />
            </div>

            <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-3 md:gap-6">
                <Block title="Masalah">{project.problem}</Block>
                <Block title="Solusi">{project.solution}</Block>
                <Block title="Dampak">
                    <Numbered items={project.impact} />
                </Block>
            </div>

            <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-6">
                <Block title="Fitur utama">
                    <Numbered items={project.features} />
                </Block>
                <Block title="Tantangan teknis">{project.challenge}</Block>
            </div>

            <div className="mt-16 grid gap-10 border-t border-line pt-5 md:mt-20 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-8">
                    <h3 className="label text-mute">Stack</h3>
                    <p className="mt-5 text-[clamp(20px,1.7vw,28px)] font-medium leading-snug tracking-[-0.02em]">{project.stack.join(" / ")}</p>
                </div>
                <div className="flex flex-wrap items-start gap-3 md:col-span-4 md:justify-end">
                    {github && (
                        <Pill href={github} external icon={<Arrow />}>
                            Kode
                        </Pill>
                    )}
                    {demo && (
                        <Pill href={demo} external solid icon={<Arrow />}>
                            Live
                        </Pill>
                    )}
                    {!github && !demo && <p className="text-[14px] text-mute md:text-right">Kode bersifat privat (milik klien / institusi)</p>}
                </div>
            </div>

            <button type="button" onClick={() => onNavigate(next.slug)} className="group mt-24 block w-full border-t border-line pt-5 text-left md:mt-32">
                <span className="label flex items-center justify-between text-mute">
                    Proyek berikutnya
                    <Arrow dir="right" className="text-[16px] text-fg transition-transform duration-500 group-hover:translate-x-1" />
                </span>
                <span className="poster mt-6 block text-[15vw] transition-colors duration-500 group-hover:text-accent md:text-[8.5vw]">{next.title}</span>
                <span className="mt-3 block text-[15px] text-mute">{next.subtitle}</span>
            </button>
        </div>
    );
};

// ---------------------------------------------------------------- SHEET
const Sheet = ({ project, onClose, onNavigate }: { project: Project; onClose: () => void; onNavigate: (slug: string) => void }) => {
    const panel = useRef<HTMLDivElement>(null);
    const scroller = useRef<HTMLDivElement>(null);
    const closeBtn = useRef<HTMLButtonElement>(null);
    const index = projects.findIndex((p) => p.slug === project.slug);
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    useLockScroll(true);

    useEffect(() => {
        const before = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        closeBtn.current?.focus({ preventScroll: true });
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            // Fokus tetap berputar di dalam modal
            if (e.key === "Tab" && panel.current) {
                const items = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
                const first = items[0];
                const last = items[items.length - 1];
                if (!first || !last) return;
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("keydown", onKey);
            before?.focus({ preventScroll: true });
        };
    }, [onClose]);

    const navBtn = "flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors duration-300 hover:bg-fg hover:text-canvas";

    return (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="studi-kasus">
            <motion.div
                className="absolute inset-0 bg-ink/70"
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
            />
            <motion.div
                ref={panel}
                style={lightTheme}
                className="absolute inset-x-0 bottom-0 top-[4vh] overflow-hidden rounded-t-[12px] bg-canvas font-grotesk text-fg md:inset-x-3 md:top-[3vh]"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.9, ease: EASE_IN_OUT }}
            >
                <div ref={scroller} data-lenis-prevent className="h-full overflow-y-auto overscroll-contain">
                    <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-line bg-canvas px-5 md:h-16 md:px-10">
                        <p className="label whitespace-nowrap text-mute">
                            <span className="hidden sm:inline">Studi kasus — </span>
                            {pad(index + 1)} / {pad(projects.length)}
                        </p>
                        <div className="flex items-center gap-2">
                            <button type="button" aria-label={`Sebelumnya: ${prev.title}`} onClick={() => onNavigate(prev.slug)} className={navBtn}>
                                <Arrow dir="left" />
                            </button>
                            <button type="button" aria-label={`Berikutnya: ${next.title}`} onClick={() => onNavigate(next.slug)} className={navBtn}>
                                <Arrow dir="right" />
                            </button>
                            <button
                                ref={closeBtn}
                                type="button"
                                onClick={onClose}
                                className="ml-2 inline-flex h-10 items-center gap-2 rounded-full bg-fg px-5 text-[13px] font-medium text-canvas"
                            >
                                <Roll text="Tutup" />
                                <span aria-hidden="true" className="text-[15px] leading-none">
                                    ×
                                </span>
                            </button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait" initial={false} onExitComplete={() => scroller.current?.scrollTo({ top: 0 })}>
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 60 }}
                            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } }}
                            exit={{ opacity: 0, transition: { duration: 0.25 } }}
                        >
                            <Study project={project} next={next} onNavigate={onNavigate} />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
};

const ProjectModal = ({ project, onClose, onNavigate }: Props) => (
    <AnimatePresence>{project && <Sheet key="sheet" project={project} onClose={onClose} onNavigate={onNavigate} />}</AnimatePresence>
);

export default ProjectModal;

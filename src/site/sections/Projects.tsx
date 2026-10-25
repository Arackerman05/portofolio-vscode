import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { featuredProjects, otherProjects } from "../../data/portfolio";
import type { Project } from "../../data/portfolio";
import { EASE_IN_OUT, EASE_OUT, FINE_POINTER, pad, progressIn, useMediaQuery } from "../lib";
import { Arrow, Container, SectionHead } from "../ui";

type OpenFn = (slug: string) => void;

// ---------------------------------------------------------------- KARTU BERTUMPUK
// Warna panggung di belakang screenshot, diambil dari warna brand tiap produk
const stage: Record<string, string> = {
    kalibra: "#C6B7F7",
    "lsp-smart": "#FF5B1F",
    seagma: "#2C4FBE",
    "ews-semeru": "#F2C230",
};

const settle = "transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]";
const lift = "shadow-[0_30px_70px_-28px_rgba(0,0,0,0.6)] ring-1 ring-black/10";

// Gambar tertinggal sedikit dari kartunya saat kartu naik (parallax).
// enter: 0 = kartu masih di bawah layar, 1 = kartu sudah di posisinya.
const Shot = ({ enter, x = 0, y = 0, className = "", children }: { enter: MotionValue<number>; x?: number; y?: number; className?: string; children: ReactNode }) => {
    const reduce = useReducedMotion();
    const tx = useTransform(enter, (e) => `${(1 - e) * x}%`);
    const ty = useTransform(enter, (e) => `${(1 - e) * y}%`);
    return (
        <motion.div className={className} style={reduce ? undefined : { x: tx, y: ty }}>
            {children}
        </motion.div>
    );
};

const Media = ({ project, enter }: { project: Project; enter: MotionValue<number> }) => {
    const [a, b = a] = project.images;
    return (
        <div className="absolute inset-0" style={{ backgroundColor: stage[project.slug] ?? "#2A2724" }}>
            {project.mobile ? (
                <div className="absolute inset-0 flex items-center justify-center gap-[4%] px-[6%]">
                    {project.images.slice(0, 3).map((im, k) => (
                        <Shot key={im.src} enter={enter} y={[12, 30, 20][k]} className="w-[29%] sm:h-[78%] sm:w-auto">
                            <img
                                src={im.src}
                                alt={im.caption}
                                loading="lazy"
                                className={`h-auto w-full rounded-[8px] sm:h-full sm:w-auto sm:rounded-[14px] ${lift} ${settle} ${
                                    k === 1 ? "translate-y-[7%] group-hover:translate-y-[2%]" : "-translate-y-[3%] group-hover:-translate-y-[7%]"
                                }`}
                            />
                        </Shot>
                    ))}
                </div>
            ) : (
                <>
                    {/* Dua screenshot utuh bersilangan, masuk dari dua arah */}
                    <Shot enter={enter} x={-16} className="absolute left-[5%] top-[7%] w-[80%] sm:w-[68%]">
                        <img
                            src={a.src}
                            alt={a.caption}
                            loading="lazy"
                            className={`w-full rounded-[4px] ${lift} ${settle} group-hover:-translate-x-[2%] group-hover:-translate-y-[2%]`}
                        />
                    </Shot>
                    <Shot enter={enter} x={16} className="absolute bottom-[7%] right-[5%] w-[80%] sm:w-[68%]">
                        <img
                            src={b.src}
                            alt={b.caption}
                            loading="lazy"
                            className={`w-full rounded-[4px] ${lift} ${settle} group-hover:translate-x-[2%] group-hover:translate-y-[2%]`}
                        />
                    </Shot>
                </>
            )}
        </div>
    );
};

const StackCard = ({
    project,
    index,
    total,
    progress,
    onOpen,
}: {
    project: Project;
    index: number;
    total: number;
    progress: MotionValue<number>;
    onOpen: () => void;
}) => {
    const reduce = useReducedMotion();
    // Kartu ke-i naik selama progress i/total..(i+1)/total, lalu tertahan.
    // Setelah tertimpa kartu berikutnya, ia mengecil & meredup sedikit demi sedikit.
    const behind = total - 1 - index;
    const placed = (index + 1) / total;
    const enter = useTransform(progress, (v) => progressIn(v, index / total, placed));
    const tilt = useTransform(enter, (e) => (1 - e) * 16);
    const scale = useTransform(progress, (v) => 1 - behind * 0.05 * progressIn(v, placed, 1));
    const shade = useTransform(progress, (v) => behind * 0.16 * progressIn(v, placed, 1));

    return (
        <div className="sticky top-0 flex h-[100svh] items-center">
            <Container>
                {/* Kartu "berdiri" dari posisi rebah saat naik ke layar */}
                <motion.div className="origin-bottom" style={reduce ? undefined : { rotateX: tilt, transformPerspective: 1300 }}>
                    <motion.article
                        style={reduce || behind === 0 ? { top: index * 16 } : { scale, top: index * 16 }}
                        className="relative flex h-[80svh] origin-top flex-col overflow-hidden rounded-[8px] bg-[#1B1A18] text-paper ring-1 ring-white/10 md:grid md:grid-cols-12"
                    >
                        <div className="flex flex-col p-5 md:col-span-5 md:p-9 lg:p-10">
                            <div className="label flex items-center justify-between gap-4 text-paper/55">
                                <span className="text-accent">
                                    {pad(index + 1)} / {pad(total)}
                                </span>
                                <span>
                                    {project.context} — {project.period}
                                </span>
                            </div>
                            <div className="mt-6 md:mt-auto">
                                {project.badge && <p className="label mb-4 text-paper/55 md:mb-6">{project.badge}</p>}
                                <h3 className="poster text-[12vw] md:text-[5vw]">{project.title}</h3>
                                <p className="mt-3 max-w-[38ch] text-[16px] leading-snug text-paper/80 md:mt-5 md:text-[17px]">{project.subtitle}</p>
                                <p className="mt-2 text-[13px] text-paper/45">{project.role}</p>
                            </div>
                            <ul className="mt-8 hidden border-t border-white/10 text-[14px] leading-snug text-paper/70 [@media(min-width:768px)_and_(min-height:860px)]:block">
                                {project.impact.slice(0, 3).map((t) => (
                                    <li key={t} className="border-b border-white/10 py-2.5">
                                        {t}
                                    </li>
                                ))}
                            </ul>
                            <button
                                type="button"
                                onClick={onOpen}
                                className="group/btn mt-6 inline-flex items-center gap-3 self-start text-[14px] font-medium md:mt-9"
                            >
                                <span className="u-link">Baca studi kasus</span>
                                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-ink transition-transform duration-500 group-hover/btn:rotate-45">
                                    <Arrow />
                                </span>
                            </button>
                        </div>
                        <button
                            type="button"
                            onClick={onOpen}
                            data-cursor="Buka"
                            aria-label={`Buka studi kasus ${project.title}`}
                            className="group relative mx-3 mb-3 min-h-0 flex-1 overflow-hidden rounded-[4px] md:col-span-7 md:my-3 md:ml-0"
                        >
                            <Media project={project} enter={enter} />
                        </button>
                        {!reduce && behind > 0 && <motion.div aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />}
                    </motion.article>
                </motion.div>
            </Container>
        </div>
    );
};

const Stack = ({ onOpen }: { onOpen: OpenFn }) => {
    const ref = useRef<HTMLDivElement>(null);
    // 0 = tepi atas tumpukan di bawah layar, 1 = kartu terakhir sudah di posisinya
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
    return (
        <div ref={ref} className="relative mt-10 md:mt-16">
            {featuredProjects.map((p, i) => (
                <StackCard
                    key={p.slug}
                    project={p}
                    index={i}
                    total={featuredProjects.length}
                    progress={scrollYProgress}
                    onOpen={() => onOpen(p.slug)}
                />
            ))}
        </div>
    );
};

// ---------------------------------------------------------------- INDEKS PROYEK LAIN
const Preview = ({ hover, x, y }: { hover: { i: number; on: boolean }; x: MotionValue<number>; y: MotionValue<number> }) => (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30" style={{ x, y }}>
        <motion.div
            className="h-[clamp(190px,17vw,280px)] w-[clamp(280px,25vw,410px)] overflow-hidden rounded-[6px] bg-ink"
            style={{ x: "-50%", y: "-50%" }}
            initial={false}
            animate={{ scale: hover.on ? 1 : 0.4, opacity: hover.on ? 1 : 0, rotate: hover.on ? -3 : 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
        >
            <motion.div
                className="h-full"
                initial={false}
                animate={{ y: `${-hover.i * 100}%` }}
                transition={{ duration: 0.7, ease: EASE_IN_OUT }}
            >
                {otherProjects.map((p) => (
                    <img key={p.slug} src={p.images[0].src} alt="" decoding="async" className="block h-full w-full object-cover object-left-top" />
                ))}
            </motion.div>
        </motion.div>
    </motion.div>
);

const Index = ({ onOpen }: { onOpen: OpenFn }) => {
    const ref = useRef<HTMLDivElement>(null);
    const fine = useMediaQuery(FINE_POINTER);
    const near = useInView(ref, { once: true, margin: "800px 0px" });
    const [hover, setHover] = useState({ i: 0, on: false });
    const spring = { stiffness: 220, damping: 26, mass: 0.6 };
    const x = useSpring(0, spring);
    const y = useSpring(0, spring);
    const offset = featuredProjects.length;

    return (
        <div
            ref={ref}
            className="relative pb-28 pt-16 md:py-40"
            onPointerMove={(e) => {
                x.set(e.clientX);
                y.set(e.clientY);
            }}
        >
            <Container>
                <div className="grid grid-cols-12 gap-x-5 md:gap-x-6">
                    <p className="label col-span-12 mb-6 text-mute md:col-span-3 md:mb-0">Proyek lainnya</p>
                    <p className="col-span-12 max-w-[40ch] text-[17px] leading-relaxed text-mute md:col-span-5 md:col-start-4">
                        Sistem desa, media, SaaS, data science, sampai aplikasi desktop pertama.
                        <span className="hidden [@media(hover:hover)_and_(pointer:fine)_and_(min-width:768px)]:inline"> Arahkan kursor untuk pratinjau.</span>
                    </p>
                </div>
                <ul className="group/list mt-14 border-b border-line md:mt-20" onPointerLeave={() => setHover((h) => ({ ...h, on: false }))}>
                    {otherProjects.map((p, i) => (
                        <li key={p.slug} className="border-t border-line transition-opacity duration-500 md:group-hover/list:opacity-30 md:hover:!opacity-100">
                            <button
                                type="button"
                                onClick={() => onOpen(p.slug)}
                                onPointerEnter={() => setHover({ i, on: true })}
                                className="group grid w-full grid-cols-12 items-baseline gap-x-5 py-6 text-left md:gap-x-6 md:py-8"
                            >
                                <span className="label col-span-2 text-mute md:col-span-1">{pad(offset + i + 1)}</span>
                                <span className="col-span-10 text-[clamp(24px,2.7vw,46px)] font-medium leading-[1.04] tracking-[-0.03em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:col-span-5 md:group-hover:translate-x-3">
                                    {p.title}
                                </span>
                                <span className="col-span-10 col-start-3 mt-2 text-[14px] leading-snug text-mute md:col-span-3 md:col-start-auto md:mt-0">
                                    {p.subtitle}
                                </span>
                                <span className="label col-span-10 col-start-3 mt-3 text-mute md:col-span-2 md:col-start-auto md:mt-0">
                                    {p.context} — {p.period}
                                </span>
                                <span className="hidden justify-self-end text-[22px] transition-transform duration-500 group-hover:rotate-45 md:col-span-1 md:block">
                                    <Arrow />
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            </Container>
            {fine && near && <Preview hover={hover} x={x} y={y} />}
        </div>
    );
};

// ---------------------------------------------------------------- SECTION
const Projects = ({ onOpen }: { onOpen: OpenFn }) => (
    <section id="proyek" data-tone="dark" className="relative pt-28 md:pt-44">
        <Container>
            <SectionHead
                index="02"
                label="Proyek"
                title="Proyek pilihan"
                intro="Setiap proyek ditulis sebagai studi kasus: masalah, solusi, dampak, dan tantangan teknis. Klik untuk melihat detail dan screenshot."
                titleClass="md:text-[12.4vw]"
            />
        </Container>
        <Stack onOpen={onOpen} />
        <Index onOpen={onOpen} />
    </section>
);

export default Projects;

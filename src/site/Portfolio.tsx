import "lenis/dist/lenis.css";
import "./site.css";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import {
    AnimatePresence, MotionConfig, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion,
    useScroll, useSpring, useTransform,
} from "framer-motion";
import { getProject, pdfFiles, profile } from "../data/portfolio";
import ProjectModal from "./ProjectModal";
import {
    EASE_IN_OUT, EASE_OUT, YEAR, pad, scrollToTarget, useClock, useLockScroll, useMediaQuery, useSectionTone,
    useSmoothScroll,
} from "./lib";
import { CursorLabel, Roll } from "./motion";
import { Arrow, Container } from "./ui";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Workflow from "./sections/Workflow";
import Projects from "./sections/Projects";
import Journey from "./sections/Journey";
import Achievements from "./sections/Achievements";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

const links = [
    { href: "#tentang", label: "Tentang" },
    { href: "#proyek", label: "Proyek" },
    { href: "#perjalanan", label: "Jejak" },
    { href: "#prestasi", label: "Prestasi" },
    { href: "#keahlian", label: "Keahlian" },
    { href: "#kontak", label: "Kontak" },
];

// ---------------------------------------------------------------- INTRO
// Hitungan 0-100, lalu tirai tersingkap ke atas. Hanya sekali per sesi.
const Intro = ({ onDone }: { onDone: () => void }) => {
    const count = useMotionValue(0);
    const shown = useTransform(count, (v) => String(Math.round(v)));
    const bar = useTransform(count, [0, 100], [0, 1]);
    useLockScroll(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        const controls = animate(count, 100, { duration: 2.1, delay: 0.25, ease: [0.65, 0, 0.35, 1], onComplete: onDone });
        return () => controls.stop();
    }, [count, onDone]);

    return (
        <motion.div
            className="fixed inset-0 z-[80] flex bg-ink text-paper"
            initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 1.05, ease: EASE_IN_OUT }}
        >
            <motion.div className="flex flex-1 flex-col" exit={{ y: -140 }} transition={{ duration: 1.05, ease: EASE_IN_OUT }}>
                <Container className="label flex items-center justify-between pt-6 text-paper/55 md:pt-8">
                    <span>{profile.name}</span>
                    <span>Portofolio — {YEAR}</span>
                </Container>
                <Container className="mt-auto pb-6 md:pb-8">
                    <div className="flex items-end justify-between gap-6">
                        <motion.p className="poster -mb-[0.06em] text-[40vw] tabular-nums md:text-[24vw]">{shown}</motion.p>
                        <div className="label hidden pb-[0.6vw] text-right text-paper/55 sm:block">
                            <p>{profile.fullTitle}</p>
                            <p className="mt-1.5">{profile.location}</p>
                        </div>
                    </div>
                    <div className="mt-5 h-px bg-white/15">
                        <motion.div className="h-px origin-left bg-accent" style={{ scaleX: bar }} />
                    </div>
                </Container>
            </motion.div>
        </motion.div>
    );
};

// ---------------------------------------------------------------- NAV
const Nav = ({ show, menuOpen, onMenu }: { show: boolean; menuOpen: boolean; onMenu: () => void }) => {
    const { scrollY } = useScroll();
    const [away, setAway] = useState(false);
    const clock = useClock();

    // Sembunyi saat menggulir ke bawah, muncul lagi saat menggulir ke atas
    useMotionValueEvent(scrollY, "change", (y) => {
        setAway(y > 240 && y > (scrollY.getPrevious() ?? 0));
    });

    return (
        <motion.header
            className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference"
            initial={{ y: "-110%" }}
            animate={{ y: show && (!away || menuOpen) ? "0%" : "-110%" }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
        >
            <Container className="pointer-events-auto grid h-16 grid-cols-[1fr_auto_1fr] items-center text-[13px] font-medium md:h-20">
                <a href="#top" className="justify-self-start" aria-label="Kembali ke atas">
                    <Roll text={profile.name} />
                </a>
                <nav aria-label="Navigasi utama" className="hidden lg:block">
                    <ul className="flex gap-7">
                        {links.map((l) => (
                            <li key={l.href}>
                                <a href={l.href}>
                                    <Roll text={l.label} />
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="col-start-3 flex items-center gap-6 justify-self-end">
                    <span className="hidden tabular-nums xl:inline">Lumajang {clock} WIB</span>
                    <a href={pdfFiles.cv} download className="hidden items-center gap-1.5 lg:inline-flex">
                        <Roll text="Unduh CV" />
                        <Arrow dir="down" />
                    </a>
                    <button type="button" onClick={onMenu} aria-expanded={menuOpen} aria-controls="menu-mobile" className="lg:hidden">
                        <Roll text={menuOpen ? "Tutup" : "Menu"} />
                    </button>
                </div>
            </Container>
        </motion.header>
    );
};

// ---------------------------------------------------------------- MENU MOBILE
const MobileMenu = () => (
    <motion.div
        id="menu-mobile"
        className="fixed inset-0 z-40 flex flex-col bg-ink pb-6 pt-20 text-paper lg:hidden"
        initial={{ clipPath: "circle(0% at 100% 0%)" }}
        animate={{ clipPath: "circle(150% at 100% 0%)" }}
        exit={{ clipPath: "circle(0% at 100% 0%)" }}
        transition={{ duration: 0.85, ease: EASE_IN_OUT }}
    >
        <Container className="flex flex-1 flex-col">
            <nav aria-label="Menu">
                <ul className="border-t border-white/10">
                    {links.map((l, i) => (
                        <li key={l.href} className="overflow-hidden border-b border-white/10">
                            <motion.a
                                href={l.href}
                                className="flex items-baseline justify-between py-2"
                                initial={{ y: "105%" }}
                                animate={{ y: "0%", transition: { duration: 0.9, ease: EASE_OUT, delay: 0.2 + i * 0.05 } }}
                                exit={{ y: "105%", transition: { duration: 0.45, ease: EASE_IN_OUT } }}
                            >
                                <span className="poster text-[15vw] sm:text-[11vw]">{l.label}</span>
                                <span className="label text-paper/40">{pad(i + 1)}</span>
                            </motion.a>
                        </li>
                    ))}
                </ul>
            </nav>
            <motion.div
                className="mt-auto flex flex-col gap-3 pt-8 text-[15px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.55, duration: 0.6 } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
                <a href={`mailto:${profile.email}`} className="u-link self-start">
                    {profile.email}
                </a>
                <a href={pdfFiles.cv} download className="inline-flex items-center gap-1.5 self-start">
                    Unduh CV <Arrow dir="down" />
                </a>
            </motion.div>
        </Container>
    </motion.div>
);

// ---------------------------------------------------------------- PROGRESS
const Progress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
    return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-accent" style={{ scaleX }} />;
};

// ---------------------------------------------------------------- HALAMAN
const Portfolio = () => {
    const reduce = useReducedMotion();
    const desktop = useMediaQuery("(min-width: 1024px)");
    const [ready, setReady] = useState(() => !("intro" in document.documentElement.dataset));
    const [settled, setSettled] = useState(ready);
    const [openSlug, setOpenSlug] = useState<string | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuShown = menuOpen && !desktop;
    const pending = useRef<string | null>(null);

    useSmoothScroll(settled && !reduce);
    useSectionTone();
    useLockScroll(menuShown);

    // Tujuan dari menu mobile baru di-scroll setelah kunci scroll dilepas
    useEffect(() => {
        if (menuShown || !pending.current) return;
        const target = pending.current;
        pending.current = null;
        scrollToTarget(target);
    }, [menuShown]);

    useEffect(() => {
        if (!menuShown) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [menuShown]);

    const finishIntro = useCallback(() => {
        setReady(true);
        try {
            sessionStorage.setItem("rouf-intro", "1");
        } catch {
            // sessionStorage tidak tersedia (mode privat), intro akan tampil lagi
        }
    }, []);

    // Latar body tetap gelap sampai tirai selesai terangkat (celah scrollbar ikut gelap)
    const settle = () => {
        delete document.documentElement.dataset.intro;
        setSettled(true);
    };

    const closeProject = useCallback(() => setOpenSlug(null), []);

    // Semua link "#..." di halaman di-scroll halus lewat satu pintu
    const onClick = (e: MouseEvent<HTMLDivElement>) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const href = (e.target as Element).closest("a")?.getAttribute("href");
        if (!href?.startsWith("#")) return;
        e.preventDefault();
        if (menuShown) {
            pending.current = href;
            setMenuOpen(false);
        } else {
            scrollToTarget(href);
        }
    };

    const modalOpen = openSlug !== null;

    return (
        <MotionConfig reducedMotion="user">
            <div className="grain min-h-screen bg-canvas font-grotesk text-fg" onClick={onClick}>
                <AnimatePresence onExitComplete={settle}>{!ready && <Intro key="intro" onDone={finishIntro} />}</AnimatePresence>
                <Progress />
                <Nav show={ready && !modalOpen} menuOpen={menuShown} onMenu={() => setMenuOpen((o) => !o)} />
                <AnimatePresence>{menuShown && <MobileMenu key="menu" />}</AnimatePresence>

                <main inert={modalOpen || menuShown}>
                    <Hero ready={ready} />
                    <About />
                    <Workflow />
                    <Projects onOpen={setOpenSlug} />
                    <Journey onOpen={setOpenSlug} />
                    <Achievements />
                    <Skills />
                </main>
                <div inert={modalOpen || menuShown}>
                    <Contact />
                </div>

                <CursorLabel />
                <ProjectModal project={getProject(openSlug ?? undefined) ?? null} onClose={closeProject} onNavigate={setOpenSlug} />
            </div>
        </MotionConfig>
    );
};

export default Portfolio;

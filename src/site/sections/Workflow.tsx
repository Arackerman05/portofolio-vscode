import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { pad } from "../lib";
import { FadeIn } from "../motion";
import { Container } from "../ui";

const steps = [
    { title: "Pahami masalah", text: "Turun langsung ke pengguna: UMKM, warga desa, HRD, asesor." },
    { title: "Rancang arsitektur", text: "Model data, alur sistem, dan spesifikasi yang jelas sebelum menulis kode." },
    { title: "Bangun dengan AI", text: "Mengorkestrasi AI coding agent untuk mempercepat implementasi." },
    { title: "Review & kirim", text: "Code review, pengujian, deploy, lalu iterasi dari umpan balik." },
];

const Intro = () => (
    <>
        <p className="label text-mute">Proses kerja</p>
        <h2 className="poster text-[20vw] md:text-[10.5vw]">
            Cara saya
            <br />
            bekerja
        </h2>
        <p className="max-w-[30ch] text-[16px] leading-relaxed text-mute">
            Empat langkah dari masalah sampai produk dipakai. Gulir untuk mengikuti alurnya.
        </p>
    </>
);

// Angka bergaris yang terisi penuh saat panelnya melintas ke tengah layar
const Step = ({ index, title, text, x }: { index: number; title: string; text: string; x: MotionValue<number> }) => {
    const ref = useRef<HTMLElement>(null);
    const left = useMotionValue(0);
    const width = useMotionValue(1);
    const fill = useTransform(() => {
        const start = window.innerWidth * 0.9;
        const p = Math.min(1, Math.max(0, (start - (left.get() + x.get())) / (width.get() * 1.4)));
        return `inset(0% ${100 - p * 100}% 0% 0%)`;
    });

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        const measure = () => {
            left.set(el.offsetLeft);
            width.set(el.offsetWidth || 1);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, [left, width]);

    return (
        <article ref={ref} className="flex h-full w-[78vw] shrink-0 flex-col justify-between border-l border-line pl-5 sm:w-[52vw] md:w-[31vw] md:pl-7">
            <span className="poster relative block text-[34vw] sm:text-[22vw] md:text-[15vw]">
                <span className="outline-text">{pad(index + 1)}</span>
                <motion.span aria-hidden="true" className="absolute inset-0" style={{ clipPath: fill }}>
                    {pad(index + 1)}
                </motion.span>
            </span>
            <div>
                <h3 className="text-[clamp(26px,2.4vw,42px)] font-medium leading-[1.05] tracking-[-0.03em]">{title}</h3>
                <p className="mt-4 max-w-[32ch] text-[16px] leading-relaxed text-mute">{text}</p>
            </div>
        </article>
    );
};

const Pinned = () => {
    const section = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const distance = useMotionValue(0);
    const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
    const x = useTransform(() => -scrollYProgress.get() * distance.get());

    // Tinggi section = jarak geser horizontal, agar gulir terasa 1:1
    useLayoutEffect(() => {
        const s = section.current;
        const t = track.current;
        if (!s || !t) return;
        const measure = () => {
            const d = Math.max(0, t.scrollWidth - document.documentElement.clientWidth);
            distance.set(d);
            s.style.height = `calc(100svh + ${d}px)`;
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(t);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [distance]);

    return (
        <section ref={section} data-tone="light" aria-label="Cara saya bekerja" className="relative h-[300vh]">
            <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
                <motion.div ref={track} style={{ x }} className="flex h-[66svh] w-max gap-6 px-5 md:h-[64svh] md:gap-8 md:px-8">
                    <div className="flex h-full w-[86vw] shrink-0 flex-col justify-between pr-6 sm:w-[60vw] md:w-[40vw]">
                        <Intro />
                    </div>
                    {steps.map((s, i) => (
                        <Step key={s.title} index={i} title={s.title} text={s.text} x={x} />
                    ))}
                    <div className="w-[8vw] shrink-0" />
                </motion.div>
                <Container className="absolute inset-x-0 bottom-6 md:bottom-9">
                    <div className="h-px bg-line">
                        <motion.div className="h-px origin-left bg-fg" style={{ scaleX: scrollYProgress }} />
                    </div>
                </Container>
            </div>
        </section>
    );
};

// Versi tanpa animasi untuk pengguna dengan "kurangi gerakan"
const Still = () => (
    <section data-tone="light" aria-label="Cara saya bekerja" className="py-28 md:py-40">
        <Container className="grid gap-12 md:grid-cols-2">
            <div className="flex flex-col gap-8">
                <Intro />
            </div>
            <div className="grid gap-10 sm:grid-cols-2">
                {steps.map((s, i) => (
                    <FadeIn key={s.title} className="border-t border-line pt-5">
                        <span className="poster block text-[18vw] sm:text-[8vw]">{pad(i + 1)}</span>
                        <h3 className="mt-6 text-[26px] font-medium tracking-[-0.03em]">{s.title}</h3>
                        <p className="mt-3 text-[16px] leading-relaxed text-mute">{s.text}</p>
                    </FadeIn>
                ))}
            </div>
        </Container>
    </section>
);

const Workflow = () => (useReducedMotion() ? <Still /> : <Pinned />);

export default Workflow;

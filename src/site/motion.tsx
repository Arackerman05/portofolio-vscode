import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
    animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll,
    useSpring, useTransform, useVelocity,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import { EASE_OUT, FINE_POINTER, progressIn, useMediaQuery } from "./lib";

// ---------------------------------------------------------------- SPLIT TEXT
// Teks naik dari balik masker, per kata atau per huruf.
type SplitProps = {
    text: string;
    by?: "word" | "char";
    className?: string;
    delay?: number;
    stagger?: number;
    duration?: number;
    /** Jika diisi, animasi dikendalikan dari luar, bukan saat elemen terlihat. */
    play?: boolean;
};

export const SplitText = ({ text, by = "word", className = "", delay = 0, stagger, duration = 1, play }: SplitProps) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
    const show = play ?? inView;
    const step = stagger ?? (by === "char" ? 0.03 : 0.06);
    const words = text.split(" ");
    const offsets = words.map((_, i) => words.slice(0, i).join("").length);

    const piece = (content: string, order: number, key: number) => (
        <motion.span
            key={key}
            className="inline-block"
            initial={{ y: "115%" }}
            animate={{ y: show ? "0%" : "115%" }}
            transition={{ duration, ease: EASE_OUT, delay: delay + order * step }}
        >
            {content}
        </motion.span>
    );

    return (
        <span ref={ref} className={className}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {words.map((w, wi) => (
                    <Fragment key={wi}>
                        <span className="-mb-[0.14em] -mt-[0.06em] inline-block overflow-hidden pb-[0.14em] pt-[0.06em] align-bottom">
                            {by === "word" ? piece(w, wi, 0) : [...w].map((ch, ci) => piece(ch, offsets[wi] + ci, ci))}
                        </span>
                        {wi < words.length - 1 && " "}
                    </Fragment>
                ))}
            </span>
        </span>
    );
};

// ---------------------------------------------------------------- SCROLL WORDS
// Kata demi kata "menyala" mengikuti posisi scroll.
export const ScrollWords = ({ text, className = "" }: { text: string; className?: string }) => {
    const ref = useRef<HTMLParagraphElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
    const words = text.split(" ");
    return (
        <p ref={ref} className={className}>
            {words.map((w, i) => (
                <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>
                    {w}
                </ScrollWord>
            ))}
        </p>
    );
};

const ScrollWord = ({ children, progress, range, still }: { children: string; progress: MotionValue<number>; range: [number, number]; still: boolean }) => {
    const opacity = useTransform(progress, (v) => 0.13 + 0.87 * progressIn(v, range[0], range[1]));
    return (
        <>
            <motion.span style={{ opacity: still ? 1 : opacity }}>{children}</motion.span>{" "}
        </>
    );
};

// ---------------------------------------------------------------- MAGNETIC
// Elemen sedikit "tertarik" ke arah kursor.
export const Magnetic = ({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const spring = { stiffness: 170, damping: 14, mass: 0.35 };
    const x = useSpring(0, spring);
    const y = useSpring(0, spring);
    return (
        <motion.span
            ref={ref}
            className={`inline-block ${className}`}
            style={{ x, y }}
            onPointerMove={(e) => {
                if (e.pointerType !== "mouse" || !ref.current) return;
                const r = ref.current.getBoundingClientRect();
                x.set((e.clientX - r.left - r.width / 2) * strength);
                y.set((e.clientY - r.top - r.height / 2) * strength);
            }}
            onPointerLeave={() => {
                x.set(0);
                y.set(0);
            }}
        >
            {children}
        </motion.span>
    );
};

// ---------------------------------------------------------------- ROLL
// Huruf berguling ke atas saat link/tombol induknya di-hover (CSS di site.css).
export const Roll = ({ text, className = "" }: { text: string; className?: string }) => (
    <span className={`roll ${className}`}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true" className="roll-track">
            {[...text].map((ch, i) => {
                const c = ch === " " ? " " : ch;
                return (
                    <span key={i} className="roll-ch" data-ch={c} style={{ "--i": i } as CSSProperties}>
                        {c}
                    </span>
                );
            })}
        </span>
    </span>
);

// ---------------------------------------------------------------- COUNT UP
// "Rp 11,9 jt" -> menghitung dari 0 ke 11,9 dengan prefix/suffix tetap.
export const CountUp = ({ value, className = "" }: { value: string; className?: string }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px 5% 0px" });
    const reduce = useReducedMotion();

    useEffect(() => {
        const el = ref.current;
        const m = value.match(/^(\D*)([\d.,]+)(.*)$/);
        if (!inView || !el || !m || reduce) return;
        const [, pre, num, suf] = m;
        const decimals = num.includes(",") ? num.split(",")[1].length : 0;
        const target = Number(num.replace(/\./g, "").replace(",", "."));
        const format = (v: number) =>
            pre + v.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suf;
        const controls = animate(0, target, {
            duration: 1.8,
            ease: EASE_OUT,
            onUpdate: (v) => {
                el.textContent = format(v);
            },
        });
        return () => controls.stop();
    }, [inView, value, reduce]);

    return (
        <span ref={ref} className={className}>
            {value}
        </span>
    );
};

// ---------------------------------------------------------------- MARQUEE
// Berjalan terus; kecepatan & arah mengikuti kecepatan scroll.
const wrap = (min: number, max: number, v: number) => {
    const r = max - min;
    return ((((v - min) % r) + r) % r) + min;
};

export const Marquee = ({ children, speed = 2, className = "" }: { children: ReactNode; speed?: number; className?: string }) => {
    const reduce = useReducedMotion();
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
    const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
    const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
    const direction = useRef(1);

    useAnimationFrame((_, delta) => {
        if (reduce) return;
        let move = direction.current * speed * (delta / 1000);
        const f = factor.get();
        if (f < 0) direction.current = -1;
        else if (f > 0) direction.current = 1;
        move += direction.current * move * f;
        baseX.set(baseX.get() + move);
    });

    return (
        <div className={`flex overflow-hidden whitespace-nowrap ${className}`}>
            <motion.div className="flex w-max shrink-0" style={{ x }}>
                {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="flex shrink-0 items-center" aria-hidden={i > 0}>
                        {children}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

// ---------------------------------------------------------------- FIT TEXT
// Ukuran huruf otomatis agar satu baris teks memenuhi lebar wadah.
export const FitText = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
    const box = useRef<HTMLSpanElement>(null);
    const text = useRef<HTMLSpanElement>(null);

    useLayoutEffect(() => {
        const wrapper = box.current;
        const el = text.current;
        if (!wrapper || !el) return;
        let last = -1;
        const fit = (force = false) => {
            const w = wrapper.clientWidth;
            if (!force && w === last) return;
            last = w;
            el.style.fontSize = "200px";
            const tw = el.offsetWidth;
            if (tw) el.style.fontSize = `${(w / tw) * 200}px`;
        };
        const refit = () => fit(true);
        fit(true);
        const ro = new ResizeObserver(() => fit());
        ro.observe(wrapper);
        document.fonts?.addEventListener("loadingdone", refit);
        document.fonts?.ready.then(refit);
        return () => {
            ro.disconnect();
            document.fonts?.removeEventListener("loadingdone", refit);
        };
    }, []);

    return (
        <span ref={box} className={`block ${className}`}>
            <span ref={text} className="inline-block whitespace-nowrap">
                {children}
            </span>
        </span>
    );
};

// ---------------------------------------------------------------- PARALLAX
export const Parallax = ({ children, className = "", amount = 10 }: { children: ReactNode; className?: string; amount?: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
    return (
        <div ref={ref} className={`overflow-hidden ${className}`}>
            <motion.div className="h-full w-full" style={reduce ? undefined : { y, scale: 1 + (amount * 2.2) / 100 }}>
                {children}
            </motion.div>
        </div>
    );
};

// ---------------------------------------------------------------- RULE & FADE
export const Rule = ({ className = "", delay = 0 }: { className?: string; delay?: number }) => (
    <motion.div
        aria-hidden="true"
        className={`h-px origin-left bg-line ${className}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -6% 0px" }}
        transition={{ duration: 1.4, ease: EASE_OUT, delay }}
    />
);

export const FadeIn = ({ children, className = "", delay = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; y?: number }) => (
    <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1, ease: EASE_OUT, delay }}
    >
        {children}
    </motion.div>
);

// ---------------------------------------------------------------- CURSOR LABEL
// Lingkaran berlabel mengikuti kursor di atas elemen ber-atribut data-cursor="...".
export const CursorLabel = () => {
    const fine = useMediaQuery(FINE_POINTER);
    const [active, setActive] = useState(false);
    const [text, setText] = useState("");
    const spring = { stiffness: 500, damping: 42, mass: 0.6 };
    const x = useSpring(-200, spring);
    const y = useSpring(-200, spring);

    useEffect(() => {
        if (!fine) return;
        let px = -200;
        let py = -200;
        const pick = () => {
            const el = document.elementFromPoint(px, py)?.closest<HTMLElement>("[data-cursor]");
            setActive(!!el);
            if (el?.dataset.cursor) setText(el.dataset.cursor);
        };
        const move = (e: PointerEvent) => {
            px = e.clientX;
            py = e.clientY;
            x.set(px);
            y.set(py);
            pick();
        };
        const leave = () => setActive(false);
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("scroll", pick, { passive: true });
        document.documentElement.addEventListener("pointerleave", leave);
        return () => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("scroll", pick);
            document.documentElement.removeEventListener("pointerleave", leave);
        };
    }, [fine, x, y]);

    if (!fine) return null;
    return (
        <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[70]" style={{ x, y }}>
            <motion.div
                className="label flex h-[88px] w-[88px] items-center justify-center rounded-full bg-accent text-ink"
                style={{ x: "-50%", y: "-50%" }}
                initial={false}
                animate={{ scale: active ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
            >
                {text}
            </motion.div>
        </motion.div>
    );
};

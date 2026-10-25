import { useCallback, useEffect, useSyncExternalStore } from "react";
import Lenis from "lenis";

// Kurva animasi yang dipakai di seluruh halaman utama
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const pad = (n: number) => String(n).padStart(2, "0");
export const YEAR = new Date().getFullYear();

// Posisi v di rentang a..b sebagai 0..1. Dipakai di useTransform bentuk fungsi untuk opacity:
// bentuk rentang [a, b] membuat framer-motion 12.34 memindahkan animasinya ke ScrollTimeline
// native, dan karena ref target belum terpasang saat anak mount, progresnya jadi progres seluruh halaman.
export const progressIn = (v: number, a: number, b: number) => (b === a ? Number(v >= b) : Math.min(1, Math.max(0, (v - a) / (b - a))));

// ---------------------------------------------------------------- SMOOTH SCROLL
let lenis: Lenis | null = null;

const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
const jump = { duration: 1.6, easing: easeInOutQuart };

export const useSmoothScroll = (enabled: boolean) => {
    useEffect(() => {
        if (!enabled) return;
        // Link "#..." ditangani sendiri oleh Portfolio (lihat scrollToTarget), jadi opsi anchors Lenis tidak dipakai
        const instance = new Lenis({ autoRaf: true, lerp: 0.1, allowNestedScroll: true });
        lenis = instance;
        return () => {
            instance.destroy();
            if (lenis === instance) lenis = null;
        };
    }, [enabled]);
};

// Scroll ke "#id" (atau "#top"), halus jika Lenis aktif.
export const scrollToTarget = (hash: string) => {
    if (lenis) return lenis.scrollTo(hash === "#top" ? 0 : hash, jump);
    if (hash === "#top") return window.scrollTo(0, 0);
    document.querySelector(hash)?.scrollIntoView();
};

// Kunci scroll halaman selama overlay (menu, modal, intro) terbuka.
export const useLockScroll = (active: boolean) => {
    useEffect(() => {
        if (!active) return;
        const html = document.documentElement;
        const instance = lenis;
        instance?.stop();
        html.style.overflow = "hidden";
        return () => {
            html.style.overflow = "";
            instance?.start();
        };
    }, [active]);
};

// ---------------------------------------------------------------- TEMA PER SECTION
// Section dengan data-tone="dark" membalik warna halaman saat melewati tengah layar.
// Warna bilah status browser ponsel (meta theme-color) ikut menyesuaikan, termasuk saat intro.
export const useSectionTone = () => {
    useEffect(() => {
        const root = document.documentElement;
        const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
        const paint = () => {
            const dark = root.dataset.theme === "dark" || "intro" in root.dataset;
            meta?.setAttribute("content", dark ? "#121110" : "#ECE9E2");
        };
        const mo = new MutationObserver(paint);
        mo.observe(root, { attributes: true, attributeFilter: ["data-theme", "data-intro"] });
        paint();
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (e.isIntersecting) root.dataset.theme = (e.target as HTMLElement).dataset.tone ?? "light";
                }
            },
            { rootMargin: "-50% 0px -50% 0px" },
        );
        document.querySelectorAll("[data-tone]").forEach((el) => io.observe(el));
        return () => {
            io.disconnect();
            mo.disconnect();
            delete root.dataset.theme;
            meta?.setAttribute("content", "#ECE9E2");
        };
    }, []);
};

// ---------------------------------------------------------------- JAM LOKAL (WIB)
const clockFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
});
const subscribeClock = (cb: () => void) => {
    const id = window.setInterval(cb, 1000);
    return () => window.clearInterval(id);
};
const readClock = () => clockFormat.format(Date.now());

export const useClock = () => useSyncExternalStore(subscribeClock, readClock, () => "");

// ---------------------------------------------------------------- MEDIA QUERY
// Efek yang mengikuti kursor (label, pratinjau) hanya untuk mouse di layar lebar
export const FINE_POINTER = "(hover: hover) and (pointer: fine) and (min-width: 768px)";

export const useMediaQuery = (query: string) => {
    const subscribe = useCallback(
        (cb: () => void) => {
            const m = window.matchMedia(query);
            m.addEventListener("change", cb);
            return () => m.removeEventListener("change", cb);
        },
        [query],
    );
    return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
};

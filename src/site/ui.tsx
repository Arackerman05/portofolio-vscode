import type { ReactNode } from "react";
import { FadeIn, SplitText } from "./motion";

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
    <div className={`mx-auto w-full max-w-[1680px] px-5 md:px-8 ${className}`}>{children}</div>
);

const arrowPaths = {
    "up-right": "M7 17 17 7M8.5 7H17v8.5",
    down: "M12 4v16m-6.5-6.5L12 20l6.5-6.5",
    up: "M12 20V4M5.5 10.5 12 4l6.5 6.5",
    left: "M20 12H4m6.5-6.5L4 12l6.5 6.5",
    right: "M4 12h16m-6.5-6.5L20 12l-6.5 6.5",
};

export const Arrow = ({ dir = "up-right", className = "" }: { dir?: keyof typeof arrowPaths; className?: string }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-[0.9em] w-[0.9em] shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={1.6}>
        <path d={arrowPaths[dir]} />
    </svg>
);

// Kepala section: label bernomor + judul poster yang muncul per huruf
export const SectionHead = ({
    index,
    label,
    title,
    intro,
    titleClass = "md:text-[8vw]",
}: {
    index: string;
    label: string;
    title: string;
    intro?: string;
    titleClass?: string;
}) => (
    <div className="grid grid-cols-12 gap-x-5 md:gap-x-6">
        <p className="label col-span-12 mb-6 text-mute md:col-span-3 md:mb-0 md:pt-[0.5vw]">
            ({index}) {label}
        </p>
        <h2 className={`poster col-span-12 text-[15vw] md:col-span-9 ${titleClass}`}>
            <SplitText text={title} by="char" stagger={0.016} />
        </h2>
        {intro && (
            <FadeIn delay={0.25} className="col-span-12 mt-8 max-w-[46ch] text-[17px] leading-relaxed text-mute md:col-span-5 md:col-start-4 md:mt-10">
                {intro}
            </FadeIn>
        )}
    </div>
);

// Tombol kapsul dengan isian yang naik dari bawah saat hover
type PillProps = {
    children: ReactNode;
    href?: string;
    onClick?: () => void;
    download?: boolean;
    external?: boolean;
    solid?: boolean;
    icon?: ReactNode;
    className?: string;
};

export const Pill = ({ children, href, onClick, download, external, solid, icon, className = "" }: PillProps) => {
    const cls = `group relative isolate inline-flex h-12 items-center overflow-hidden rounded-full border px-6 text-[14px] font-medium ${
        solid ? "border-fg bg-fg text-canvas" : "border-line text-fg"
    } ${className}`;
    const inner = (
        <>
            <span
                aria-hidden="true"
                className={`absolute inset-0 -z-10 translate-y-full rounded-t-[50%] transition-[transform,border-radius] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:translate-y-0 group-hover:rounded-t-none ${
                    solid ? "bg-accent" : "bg-fg"
                }`}
            />
            <span className={`flex items-center gap-3 transition-colors duration-500 ${solid ? "group-hover:text-ink" : "group-hover:text-canvas"}`}>
                {children}
                {icon}
            </span>
        </>
    );
    if (href) {
        return (
            <a
                href={href}
                className={cls}
                download={download || undefined}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
            >
                {inner}
            </a>
        );
    }
    return (
        <button type="button" onClick={onClick} className={cls}>
            {inner}
        </button>
    );
};

import type { PointerEvent } from "react";
import { achievements } from "../../data/portfolio";
import { Rule } from "../motion";
import { Container, SectionHead } from "../ui";

// Blok warna masuk dari sisi tempat kursor datang (atas/bawah), dan keluar ke sisi kursor pergi
const edge = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--edge", e.clientY - r.top < r.height / 2 ? "top" : "bottom");
};

const Achievements = () => (
    <section id="prestasi" data-tone="light" className="relative py-28 md:py-44">
        <Container>
            <SectionHead index="04" label="Prestasi" title="Pendanaan, kompetisi, dan pengabdian" titleClass="md:text-[6.4vw]" />
            <ul className="mt-16 md:mt-24">
                {achievements.map((a, i) => (
                    <li key={a.title} className="group relative isolate" onPointerEnter={edge} onPointerLeave={edge}>
                        <Rule delay={i * 0.06} />
                        <span
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 origin-[center_var(--edge,bottom)] scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-100"
                        />
                        <div className="grid grid-cols-12 items-baseline gap-x-5 py-7 transition-colors duration-300 group-hover:text-ink md:gap-x-6 md:py-9">
                            <span className="label col-span-3 text-mute transition-colors group-hover:text-ink/70 md:col-span-1 md:pl-1">{a.year}</span>
                            <span className="label col-span-9 text-mute transition-colors group-hover:text-ink/70 md:col-span-2">{a.type}</span>
                            <h3 className="col-span-12 mt-4 text-[clamp(26px,2.5vw,44px)] font-medium leading-[1.04] tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:col-span-5 md:mt-0 md:group-hover:translate-x-4">
                                {a.title}
                            </h3>
                            <div className="col-span-12 mt-3 text-[14px] leading-snug md:col-span-4 md:mt-0 md:pr-2">
                                <p>{a.org}</p>
                                <p className="mt-1 text-mute transition-colors group-hover:text-ink/70">{a.detail}</p>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
            <Rule />
        </Container>
    </section>
);

export default Achievements;

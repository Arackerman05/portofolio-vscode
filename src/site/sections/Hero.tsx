import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { pdfFiles, profile } from "../../data/portfolio";
import profileImg from "../../assets/profile.jpeg";
import { EASE_IN_OUT, EASE_OUT, progressIn } from "../lib";
import { FitText, Roll, SplitText } from "../motion";
import { Arrow, Container, Pill } from "../ui";

const meta = [
    { key: "Peran", value: profile.fullTitle },
    { key: "Studi", value: `${profile.status}, ${profile.campus}` },
    { key: "Basis", value: profile.location },
];

const socials = [
    { label: "GitHub", href: profile.links.github },
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "Email", href: `mailto:${profile.email}` },
];

const Hero = ({ ready }: { ready: boolean }) => {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const sink = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
    const fade = useTransform(scrollYProgress, (v) => 1 - progressIn(v, 0, 0.55));
    const lift = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
    const drift = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
    const at = (delay: number) => ({ duration: 1.1, ease: EASE_OUT, delay });

    return (
        <section ref={ref} id="top" data-tone="light" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28">
            <motion.div style={reduce ? undefined : { opacity: fade, y: lift }} className="flex-1">
                <Container className="grid grid-cols-12 gap-x-5 gap-y-10 md:gap-x-6">
                    <div className="col-span-12 md:col-span-6 lg:col-span-5">
                        <motion.p
                            className="label flex items-center gap-2.5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: ready ? 1 : 0 }}
                            transition={at(0.6)}
                        >
                            <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                            Tersedia untuk kerja, magang &amp; kolaborasi
                        </motion.p>
                        <p className="mt-6 text-[clamp(26px,2.55vw,44px)] font-medium leading-[1.08] tracking-[-0.025em]">
                            <SplitText text={profile.tagline} play={ready} delay={0.5} stagger={0.022} />
                        </p>
                        <motion.div
                            className="mt-9 flex flex-wrap gap-3"
                            initial={{ opacity: 0, y: 18 }}
                            animate={ready ? { opacity: 1, y: 0 } : undefined}
                            transition={at(1)}
                        >
                            <Pill href="#proyek" solid icon={<Arrow dir="down" />}>
                                Lihat proyek
                            </Pill>
                            <Pill href={pdfFiles.cv} download icon={<Arrow dir="down" />}>
                                Unduh CV
                            </Pill>
                        </motion.div>
                    </div>

                    <dl className="col-span-7 self-end text-[13px] leading-snug md:col-span-3 md:col-start-8 md:self-start">
                        {meta.map((m, i) => (
                            <motion.div
                                key={m.key}
                                className="border-t border-line pb-4 pt-3"
                                initial={{ opacity: 0, y: 14 }}
                                animate={ready ? { opacity: 1, y: 0 } : undefined}
                                transition={at(0.7 + i * 0.08)}
                            >
                                <dt className="label text-mute">{m.key}</dt>
                                <dd className="mt-1.5">{m.value}</dd>
                            </motion.div>
                        ))}
                    </dl>

                    <div className="col-span-5 md:col-span-2 md:col-start-11">
                        <motion.div
                            className="group relative aspect-[3/4] overflow-hidden rounded-[3px] bg-ink"
                            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                            animate={ready ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
                            transition={{ duration: 1.3, ease: EASE_IN_OUT, delay: 0.35 }}
                        >
                            <motion.img
                                src={profileImg}
                                alt={`Foto ${profile.name}`}
                                className="h-full w-full object-cover object-[50%_30%] grayscale transition-[filter] duration-700 group-hover:grayscale-0"
                                initial={{ scale: 1.35 }}
                                animate={ready ? { scale: 1.08 } : undefined}
                                transition={{ duration: 1.8, ease: EASE_OUT, delay: 0.35 }}
                                style={reduce ? undefined : { y: drift }}
                            />
                        </motion.div>
                    </div>
                </Container>
            </motion.div>

            <Container className="relative mt-12">
                <motion.div
                    className="flex items-center justify-between border-t border-line py-4 text-[13px]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: ready ? 1 : 0 }}
                    transition={at(1.1)}
                >
                    <span className="hidden items-center gap-2 text-mute sm:flex">
                        <Arrow dir="down" /> Gulir untuk menjelajah
                    </span>
                    <ul className="flex gap-6">
                        {socials.map((s) => (
                            <li key={s.label}>
                                <a
                                    href={s.href}
                                    target={s.href.startsWith("http") ? "_blank" : undefined}
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1"
                                >
                                    <Roll text={s.label} />
                                    <Arrow className="text-mute" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </motion.div>
                <motion.h1 className="poster -mb-[0.02em]" style={reduce ? undefined : { y: sink }}>
                    <FitText>
                        <SplitText text={profile.name} by="char" play={ready} delay={0.15} stagger={0.05} duration={1.25} />
                    </FitText>
                </motion.h1>
            </Container>
        </section>
    );
};

export default Hero;

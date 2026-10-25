import { Fragment } from "react";
import { education, skillGroups } from "../../data/portfolio";
import { pad } from "../lib";
import { FadeIn, Marquee } from "../motion";
import { Container, SectionHead } from "../ui";

const rowA = [...skillGroups[0].items, ...skillGroups[1].items];
const rowB = skillGroups.slice(2).flatMap((g) => g.items.slice(0, 3));

const Dot = () => <span aria-hidden="true" className="mx-[0.32em] inline-block h-[0.13em] w-[0.13em] shrink-0 rounded-full bg-accent" />;

const Row = ({ items, outline }: { items: string[]; outline?: boolean }) =>
    items.map((t) => (
        <Fragment key={t}>
            <span className={outline ? "outline-text" : undefined}>{t}</span>
            <Dot />
        </Fragment>
    ));

const Skills = () => (
    <section id="keahlian" data-tone="light" className="relative overflow-hidden py-28 md:py-44">
        <Container>
            <SectionHead
                index="05"
                label="Keahlian"
                title="Arsitek dulu, lalu eksekusi cepat"
                intro="Fokus saya ada di desain sistem dan keputusan teknis. Implementasi dipercepat dengan AI coding agent, sementara kualitas dijaga lewat review dan pengujian."
                titleClass="md:text-[7vw]"
            />
        </Container>

        <div className="poster mt-20 text-[16vw] md:mt-32 md:text-[8.5vw]">
            <Marquee speed={1.4} className="border-y border-line py-[0.12em]">
                <Row items={rowA} />
            </Marquee>
            <Marquee speed={-1.4} className="border-b border-line py-[0.12em]">
                <Row items={rowB} outline />
            </Marquee>
        </div>

        <Container className="mt-20 md:mt-32">
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {skillGroups.map((g, i) => (
                    <FadeIn key={g.title} delay={(i % 3) * 0.08} className="border-t border-line pt-5">
                        <div className="flex items-baseline justify-between gap-4">
                            <h3 className="text-[22px] font-medium leading-tight tracking-[-0.02em]">{g.title}</h3>
                            <span className="label text-mute">{pad(i + 1)}</span>
                        </div>
                        {g.description && <p className="mt-2 text-[14px] leading-snug text-mute">{g.description}</p>}
                        <p className="mt-6 text-[16px] leading-relaxed">{g.items.join(", ")}</p>
                    </FadeIn>
                ))}
            </div>

            <div className="mt-24 grid grid-cols-12 gap-x-5 md:mt-36 md:gap-x-6">
                <p className="label col-span-12 mb-6 text-mute md:col-span-3 md:mb-0 md:pt-7">Pendidikan</p>
                <ul className="col-span-12 border-b border-line md:col-span-9">
                    {education.map((e) => (
                        <li key={e.school} className="grid grid-cols-9 gap-x-5 border-t border-line py-6 md:gap-x-6 md:py-7">
                            <span className="label col-span-9 text-mute md:col-span-2">{e.period}</span>
                            <h3 className="col-span-9 mt-3 text-[clamp(22px,1.8vw,30px)] font-medium leading-tight tracking-[-0.02em] md:col-span-3 md:mt-0">
                                {e.degree}
                            </h3>
                            <div className="col-span-9 mt-2 text-[15px] leading-snug md:col-span-4 md:mt-0">
                                <p>{e.school}</p>
                                {e.note && <p className="mt-1.5 text-mute">{e.note}</p>}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </Container>
    </section>
);

export default Skills;

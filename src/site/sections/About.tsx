import { profile, stats } from "../../data/portfolio";
import { pad } from "../lib";
import { CountUp, FadeIn, ScrollWords, SplitText } from "../motion";
import { Container } from "../ui";

const About = () => (
    <section id="tentang" data-tone="light" className="relative py-28 md:py-44">
        <Container>
            <div className="grid grid-cols-12 gap-x-5 md:gap-x-6">
                <p className="label col-span-12 mb-8 text-mute md:col-span-3 md:mb-0 md:pt-[0.9vw]">(01) Tentang</p>
                <ScrollWords
                    text={profile.summary}
                    className="col-span-12 text-[clamp(28px,4vw,66px)] font-medium leading-[1.04] tracking-[-0.035em] md:col-span-9"
                />
            </div>

            <div className="mt-24 grid grid-cols-1 gap-x-6 sm:grid-cols-2 md:mt-40 lg:grid-cols-4">
                {stats.map((s, i) => (
                    <FadeIn key={s.label} delay={i * 0.08} className="border-t border-line pb-12 pt-5">
                        <span className="label text-mute">{pad(i + 1)}</span>
                        <CountUp value={s.value} className="poster mt-8 block normal-case tabular-nums text-[clamp(64px,6.2vw,116px)]" />
                        <p className="mt-4 max-w-[24ch] text-[15px] leading-snug text-mute">{s.label}</p>
                    </FadeIn>
                ))}
            </div>

            <div className="mt-16 grid grid-cols-12 gap-x-5 gap-y-10 md:mt-28 md:gap-x-6">
                <h3 className="col-span-12 max-w-[16ch] text-[clamp(30px,2.6vw,46px)] font-medium leading-[1.04] tracking-[-0.03em] md:col-span-3">
                    <SplitText text="Dari tugas kuliah ke produk yang dipakai orang" />
                </h3>
                <div className="col-span-12 grid gap-10 md:col-span-9 md:grid-cols-3 md:gap-6">
                    {profile.story.map((p, i) => (
                        <FadeIn key={p.slice(0, 24)} delay={i * 0.1} className="border-t border-line pt-5">
                            <span className="label text-mute">{pad(i + 1)}</span>
                            <p className="mt-6 text-[16px] leading-[1.65]">{p}</p>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </Container>
    </section>
);

export default About;

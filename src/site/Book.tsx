import type { ReactNode } from "react";
import {
    achievements, featuredProjects, journey, otherProjects, pdfFiles, profile, skillGroups, stats,
} from "../data/portfolio";
import type { Project } from "../data/portfolio";
import profileImg from "../assets/profile.jpeg";
import PrintToolbar from "./PrintToolbar";
import "./print.css";

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");

// Pasangkan proyek lain dua per halaman
const otherPairs: Project[][] = [];
for (let i = 0; i < otherProjects.length; i += 2) otherPairs.push(otherProjects.slice(i, i + 2));

// Nomor halaman: 1 sampul, 2 profil, 3 perjalanan, lalu proyek unggulan, proyek lain, penutup
const firstFeaturedPage = 4;
const firstOtherPage = firstFeaturedPage + featuredProjects.length;
const closingPage = firstOtherPage + otherPairs.length;

const Page = ({ n, title, children, className = "" }: { n: number; title?: string; children: ReactNode; className?: string }) => (
    <section className={`sheet sheet-fixed flex flex-col px-[16mm] pb-[12mm] pt-[14mm] ${className}`}>
        {title && (
            <header className="mb-6 flex items-center justify-between border-b border-zinc-200 pb-2 text-[8.5pt] uppercase tracking-[0.2em] text-zinc-400">
                <span>{profile.name} · Portfolio</span>
                <span>{title}</span>
            </header>
        )}
        <div className="flex-1 min-h-0">{children}</div>
        <footer className="mt-4 flex justify-between text-[8.5pt] text-zinc-400">
            <span>{strip(profile.site)}</span>
            <span className="font-code">{pad(n)}</span>
        </footer>
    </section>
);

const Label = ({ children }: { children: ReactNode }) => (
    <p className="mb-1 font-code text-[8pt] font-semibold uppercase tracking-[0.18em] text-sky-700">{children}</p>
);

const Stack = ({ items }: { items: string[] }) => (
    <div className="flex flex-wrap gap-1">
        {items.map((s) => (
            <span key={s} className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-code text-[7.5pt] text-zinc-700">{s}</span>
        ))}
    </div>
);

// ---------------------------------------------------------------- SAMPUL
const Cover = () => (
    <section className="sheet sheet-fixed sheet-dark flex flex-col justify-between p-[18mm]">
        <div className="flex items-center justify-between font-code text-[9pt] text-zinc-400">
            <span>PORTFOLIO</span>
            <span>{new Date().getFullYear()}</span>
        </div>
        <div>
            <img src={profileImg} alt="" className="mb-10 h-[52mm] w-[52mm] rounded-2xl object-cover ring-1 ring-white/10" />
            <h1 className="text-[48pt] font-extrabold leading-none tracking-tight">{profile.name}</h1>
            <p className="mt-4 text-[16pt] font-semibold text-sky-300">{profile.fullTitle}</p>
            <p className="mt-5 max-w-[140mm] text-[11.5pt] leading-relaxed text-zinc-400">{profile.tagline}</p>
        </div>
        <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 text-[9.5pt] text-zinc-400">
            <div>
                <p className="text-white">{profile.status}</p>
                <p>{profile.campus}</p>
                <p>{profile.location}</p>
            </div>
            <div className="text-right">
                <p className="text-white">{profile.email}</p>
                <p>{profile.whatsappDisplay}</p>
                <p>{strip(profile.site)}</p>
            </div>
        </div>
    </section>
);

// ---------------------------------------------------------------- PROFIL + DAFTAR ISI
const ProfilePage = () => (
    <Page n={2} title="Profil">
        <h2 className="text-[22pt] font-bold tracking-tight">Tentang saya</h2>
        <div className="mt-4 space-y-3 text-[10.5pt] leading-relaxed text-zinc-700">
            {profile.story.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        </div>
        <div className="mt-7 grid grid-cols-4 gap-3">
            {stats.map((s) => (
                <div key={s.label} className="rounded-xl bg-zinc-50 p-3 ring-1 ring-zinc-200">
                    <p className="text-[15pt] font-bold text-zinc-900">{s.value}</p>
                    <p className="text-[8pt] leading-tight text-zinc-500">{s.label}</p>
                </div>
            ))}
        </div>
        <div className="mt-8">
            <Label>Daftar isi</Label>
            <ol className="mt-2 divide-y divide-zinc-100 text-[10pt]">
                <li className="flex justify-between py-1.5"><span>Perjalanan & prestasi</span><span className="font-code text-zinc-400">03</span></li>
                {featuredProjects.map((p, i) => (
                    <li key={p.slug} className="flex justify-between py-1.5">
                        <span><span className="font-semibold">{p.title}</span> <span className="text-zinc-500">· {p.subtitle}</span></span>
                        <span className="font-code text-zinc-400">{pad(firstFeaturedPage + i)}</span>
                    </li>
                ))}
                <li className="flex justify-between py-1.5"><span>Proyek lainnya ({otherProjects.length})</span><span className="font-code text-zinc-400">{pad(firstOtherPage)}</span></li>
                <li className="flex justify-between py-1.5"><span>Keahlian & kontak</span><span className="font-code text-zinc-400">{pad(closingPage)}</span></li>
            </ol>
        </div>
    </Page>
);

// ---------------------------------------------------------------- PERJALANAN
const JourneyPage = () => (
    <Page n={3} title="Perjalanan">
        <h2 className="text-[22pt] font-bold tracking-tight">Perjalanan & prestasi</h2>
        <div className="mt-5 grid grid-cols-[1.45fr_1fr] gap-7">
            <ol className="relative border-l border-zinc-200">
                {journey.map((j) => (
                    <li key={j.title} className="relative pb-3 pl-4">
                        <span className="absolute -left-[4px] top-1.5 h-2 w-2 rounded-full bg-sky-600" />
                        <p className="font-code text-[7.5pt] text-zinc-400">{j.period}</p>
                        <p className="text-[9.5pt] font-semibold leading-snug">{j.title}</p>
                        <p className="text-[8pt] text-zinc-500">{j.org}</p>
                    </li>
                ))}
            </ol>
            <div>
                <Label>Prestasi & kegiatan</Label>
                <ul className="mt-2 space-y-3">
                    {achievements.map((a) => (
                        <li key={a.title} className="rounded-lg bg-zinc-50 p-3 ring-1 ring-zinc-200">
                            <p className="font-code text-[7.5pt] text-amber-700">{a.type} · {a.year}</p>
                            <p className="text-[9.5pt] font-semibold leading-snug">{a.title}</p>
                            <p className="text-[8pt] text-zinc-500">{a.org}</p>
                            <p className="mt-1 text-[8.5pt] text-zinc-700">{a.detail}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </Page>
);

// ---------------------------------------------------------------- PROYEK UNGGULAN
const Screens = ({ project }: { project: Project }) => {
    if (project.mobile) {
        return (
            <div className="grid grid-cols-4 gap-3">
                {project.images.slice(0, 4).map((im) => (
                    <figure key={im.src}>
                        <img src={im.src} alt="" className="h-[74mm] w-full rounded-lg object-cover object-top ring-1 ring-zinc-200" />
                        <figcaption className="mt-1 truncate text-[7pt] text-zinc-500">{im.caption}</figcaption>
                    </figure>
                ))}
            </div>
        );
    }
    // Tinggi tetap agar halaman tidak meluap
    const [main, ...rest] = project.images;
    return (
        <figure>
            <div className="grid h-[70mm] grid-cols-[1.6fr_1fr] gap-3">
                <img src={main.src} alt="" className="h-full w-full rounded-lg object-cover object-top ring-1 ring-zinc-200" />
                <div className="grid min-h-0 grid-rows-2 gap-3">
                    {rest.slice(0, 2).map((im) => (
                        <img key={im.src} src={im.src} alt="" className="h-full min-h-0 w-full rounded-lg object-cover object-top ring-1 ring-zinc-200" />
                    ))}
                </div>
            </div>
            <figcaption className="mt-1 text-[7pt] text-zinc-500">
                {[main, ...rest.slice(0, 2)].map((im) => im.caption).join(" · ")}
            </figcaption>
        </figure>
    );
};

const FeaturedPage = ({ project, n, index }: { project: Project; n: number; index: number }) => (
    <Page n={n} title={`Proyek ${pad(index + 1)}`}>
        <div className="flex items-center gap-2 text-[8.5pt]">
            <span className="rounded-full bg-sky-100 px-2 py-0.5 font-medium text-sky-800">{project.context}</span>
            {project.badge && <span className="text-amber-700">★ {project.badge}</span>}
            <span className="font-code text-zinc-400">{project.period}</span>
        </div>
        <h2 className="mt-2 text-[24pt] font-extrabold leading-tight tracking-tight">{project.title}</h2>
        <p className="text-[11pt] text-zinc-600">{project.subtitle}</p>
        <p className="mt-1 text-[9pt] text-zinc-500"><span className="font-semibold text-zinc-800">{project.role}</span> · {project.org}</p>

        <div className="mt-5">
            <Screens project={project} />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-7 gap-y-4 text-[9.5pt] leading-relaxed text-zinc-700">
            <div>
                <Label>Masalah</Label>
                <p>{project.problem}</p>
            </div>
            <div>
                <Label>Solusi</Label>
                <p>{project.solution}</p>
            </div>
            <div>
                <Label>Fitur utama</Label>
                <ul className="list-disc space-y-0.5 pl-4 marker:text-zinc-400">
                    {project.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
            </div>
            <div>
                <Label>Dampak</Label>
                <ul className="space-y-0.5">
                    {project.impact.map((i) => <li key={i} className="flex gap-1.5"><span className="text-sky-600">→</span>{i}</li>)}
                </ul>
            </div>
            <div className="col-span-2 rounded-lg bg-zinc-50 p-3 ring-1 ring-zinc-200">
                <Label>Tantangan teknis</Label>
                <p>{project.challenge}</p>
            </div>
        </div>
        <div className="mt-4">
            <Stack items={project.stack} />
        </div>
    </Page>
);

// ---------------------------------------------------------------- PROYEK LAIN
const OtherBlock = ({ project }: { project: Project }) => (
    <div className="grid grid-cols-[1fr_1.15fr] gap-5">
        <div className="space-y-2">
            {project.images.slice(0, 2).map((im) => (
                <img key={im.src} src={im.src} alt="" className="aspect-[16/10] w-full rounded-lg object-cover object-top ring-1 ring-zinc-200" />
            ))}
        </div>
        <div className="text-[9pt] leading-relaxed text-zinc-700">
            <div className="flex items-center gap-2 text-[8pt]">
                <span className="rounded-full bg-sky-100 px-2 py-0.5 font-medium text-sky-800">{project.context}</span>
                <span className="font-code text-zinc-400">{project.period}</span>
            </div>
            <h3 className="mt-1.5 text-[14pt] font-bold leading-tight text-zinc-900">{project.title}</h3>
            <p className="text-zinc-600">{project.subtitle}</p>
            <p className="mt-0.5 text-[8.5pt] text-zinc-500"><span className="font-semibold text-zinc-800">{project.role}</span> · {project.org}</p>
            <p className="mt-2">{project.solution}</p>
            <ul className="mt-2 space-y-0.5">
                {project.impact.slice(0, 3).map((i) => <li key={i} className="flex gap-1.5"><span className="text-sky-600">→</span>{i}</li>)}
            </ul>
            <div className="mt-2.5"><Stack items={project.stack} /></div>
            {(project.links.demo || project.links.github) && (
                <p className="mt-2 text-[8pt] text-zinc-500">{strip(project.links.demo ?? project.links.github!)}</p>
            )}
        </div>
    </div>
);

const OtherPage = ({ pair, n }: { pair: Project[]; n: number }) => (
    <Page n={n} title="Proyek lainnya">
        {n === firstOtherPage && <h2 className="mb-5 text-[22pt] font-bold tracking-tight">Proyek lainnya</h2>}
        <div className="space-y-7">
            {pair.map((p, i) => (
                <div key={p.slug} className={i > 0 ? "border-t border-zinc-200 pt-7" : ""}>
                    <OtherBlock project={p} />
                </div>
            ))}
        </div>
    </Page>
);

// ---------------------------------------------------------------- PENUTUP
const ClosingPage = () => (
    <Page n={closingPage} title="Keahlian & kontak">
        <h2 className="text-[22pt] font-bold tracking-tight">Keahlian</h2>
        <p className="mt-2 max-w-[150mm] text-[10pt] text-zinc-600">
            Fokus saya ada di desain sistem dan keputusan teknis. Implementasi dipercepat dengan AI coding agent, sementara kualitas dijaga lewat review dan pengujian.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4">
            {skillGroups.map((g) => (
                <div key={g.title} className="rounded-xl p-4 ring-1 ring-zinc-200">
                    <p className="text-[10.5pt] font-semibold">{g.title}</p>
                    {g.description && <p className="text-[8.5pt] text-zinc-500">{g.description}</p>}
                    <div className="mt-2"><Stack items={g.items} /></div>
                </div>
            ))}
        </div>
        <div className="mt-8 rounded-2xl bg-[#0b0d12] p-7 text-white">
            <p className="font-code text-[8.5pt] tracking-[0.2em] text-sky-400">MARI BEKERJA SAMA</p>
            <p className="mt-2 text-[16pt] font-bold">Terbuka untuk kerja, magang, freelance, dan kolaborasi.</p>
            <div className="mt-4 grid grid-cols-2 gap-y-1 text-[9.5pt] text-zinc-300">
                <span>Email: {profile.email}</span>
                <span>WhatsApp: {profile.whatsappDisplay}</span>
                <span>LinkedIn: {strip(profile.links.linkedin)}</span>
                <span>GitHub: {strip(profile.links.github)}</span>
                <span className="col-span-2">Web: {strip(profile.site)}</span>
            </div>
        </div>
    </Page>
);

const Book = () => (
    <div className="min-h-screen pb-10 font-sans text-zinc-900 print:min-h-0 print:pb-0">
        <PrintToolbar pdf={pdfFiles.book} label="Portfolio Book" />
        <Cover />
        <ProfilePage />
        <JourneyPage />
        {featuredProjects.map((p, i) => (
            <FeaturedPage key={p.slug} project={p} n={firstFeaturedPage + i} index={i} />
        ))}
        {otherPairs.map((pair, i) => (
            <OtherPage key={pair[0].slug} pair={pair} n={firstOtherPage + i} />
        ))}
        <ClosingPage />
    </div>
);

export default Book;

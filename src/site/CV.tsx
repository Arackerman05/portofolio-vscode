import type { ReactNode } from "react";
import { achievements, education, journey, pdfFiles, profile, projects, skillGroups } from "../data/portfolio";
import PrintToolbar from "./PrintToolbar";
import "./print.css";

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const Heading = ({ children }: { children: ReactNode }) => (
    <h2 className="mb-2.5 mt-6 border-b border-zinc-300 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-sky-700">{children}</h2>
);

// Pengalaman = pekerjaan, pengabdian, dan kepemimpinan tim (bukan lomba/prestasi)
const experience = journey.filter((j) => j.kind === "kerja" || j.kind === "pengabdian" || j.project === "kelontong-sync");
// Proyek yang belum muncul di bagian Pengalaman, ditulis ringkas satu baris
const coveredSlugs = new Set(experience.map((e) => e.project));
const cvProjects = projects.filter((p) => !coveredSlugs.has(p.slug));

const CV = () => (
    <div className="min-h-screen pb-10 font-sans print:min-h-0 print:pb-0">
        <PrintToolbar pdf={pdfFiles.cv} label="CV" />
        <article className="sheet sheet-flow text-[10.5pt] leading-snug">
            {/* HEADER */}
            <header className="flex items-end justify-between gap-6 border-b-2 border-zinc-900 pb-4">
                <div>
                    <h1 className="text-[26pt] font-extrabold leading-none tracking-tight">{profile.name}</h1>
                    <p className="mt-1.5 text-[12pt] font-semibold text-sky-700">{profile.fullTitle}</p>
                    <p className="mt-0.5 text-zinc-600">{profile.status} · {profile.campus}</p>
                </div>
                <ul className="shrink-0 text-right text-[9pt] leading-relaxed text-zinc-700">
                    <li>{profile.location}</li>
                    <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
                    <li><a href={`https://wa.me/${profile.whatsapp}`}>{profile.whatsappDisplay}</a></li>
                    <li><a href={profile.links.linkedin}>{strip(profile.links.linkedin)}</a></li>
                    <li><a href={profile.links.github}>{strip(profile.links.github)}</a> · <a href={profile.site}>{strip(profile.site)}</a></li>
                </ul>
            </header>

            <Heading>Ringkasan</Heading>
            <p className="text-zinc-800">{profile.summary}</p>

            <Heading>Pengalaman</Heading>
            <div className="space-y-3">
                {experience.map((e) => (
                    <div key={e.title} className="avoid-break">
                        <div className="flex items-baseline justify-between gap-4">
                            <p className="font-semibold">{e.title}</p>
                            <p className="shrink-0 text-[9pt] text-zinc-500">{e.period}</p>
                        </div>
                        <p className="text-[9.5pt] italic text-zinc-600">{e.org}</p>
                        <p className="mt-0.5 text-zinc-800">{e.description}</p>
                    </div>
                ))}
            </div>

            <Heading>Proyek Lainnya</Heading>
            <ul className="space-y-1.5">
                {cvProjects.map((p) => (
                    <li key={p.slug} className="avoid-break">
                        <div className="flex items-baseline justify-between gap-4">
                            <p>
                                <span className="font-semibold">{p.title}</span>
                                <span className="text-zinc-700"> · {p.subtitle}</span>
                                <span className="text-zinc-500"> ({p.role})</span>
                            </p>
                            <p className="shrink-0 text-[9pt] text-zinc-500">{p.period}</p>
                        </div>
                        <p className="text-[9pt] text-zinc-500">
                            {p.stack.join(" · ")}
                            {(p.links.demo || p.links.github) && <> · {strip(p.links.demo ?? p.links.github!)}</>}
                        </p>
                    </li>
                ))}
            </ul>

            <Heading>Prestasi & Kegiatan</Heading>
            <ul className="space-y-1">
                {achievements.map((a) => (
                    <li key={a.title} className="avoid-break flex justify-between gap-4">
                        <span>
                            <span className="font-semibold">{a.title}</span>
                            <span className="text-zinc-600">, {a.org}. {a.detail}</span>
                        </span>
                        <span className="shrink-0 text-[9pt] text-zinc-500">{a.year}</span>
                    </li>
                ))}
            </ul>

            <Heading>Keahlian</Heading>
            <dl className="avoid-break grid grid-cols-[34mm_1fr] gap-x-3 gap-y-1">
                {skillGroups.map((g) => (
                    <div key={g.title} className="contents">
                        <dt className="font-semibold">{g.title}</dt>
                        <dd className="text-zinc-800">{g.items.join(", ")}</dd>
                    </div>
                ))}
            </dl>

            <Heading>Pendidikan</Heading>
            <div className="avoid-break space-y-2">
                {education.map((e) => (
                    <div key={e.school}>
                        <div className="flex items-baseline justify-between gap-4">
                            <p><span className="font-semibold">{e.degree}</span>, {e.school}</p>
                            <p className="shrink-0 text-[9pt] text-zinc-500">{e.period}</p>
                        </div>
                        {e.note && <p className="text-zinc-700">{e.note}</p>}
                    </div>
                ))}
            </div>

            <p className="mt-6 border-t border-zinc-200 pt-2 text-center text-[8.5pt] text-zinc-500">
                Studi kasus lengkap dengan screenshot: {strip(profile.site)}
            </p>
        </article>
    </div>
);

export default CV;

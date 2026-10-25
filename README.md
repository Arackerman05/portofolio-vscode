# Portfolio · Abd. Rouf

Portofolio pribadi **Abd. Rouf**, Product Engineer & Solution Architect.

**Live:** https://portofolio-vscode-beta.vercel.app

## Mode

| Rute    | Isi                                                                 |
| ------- | ------------------------------------------------------------------- |
| `/`     | Situs profesional satu halaman: perjalanan, studi kasus, prestasi   |
| `/dev`  | Mode VS Code interaktif (versi lama portofolio)                     |
| `/cv`   | CV A4 siap cetak                                                    |
| `/book` | Portfolio Book A4 (sampul, profil, satu halaman per proyek)         |

Semua konten (profil, perjalanan, proyek, prestasi, keahlian) diambil dari satu file:
[`src/data/portfolio.ts`](src/data/portfolio.ts). Ubah di sana, maka web, CV, dan Portfolio Book ikut berubah.

Screenshot proyek ada di `public/projects/<slug>/01.webp`, `02.webp`, dan seterusnya.

## Pengembangan

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build
pnpm lint
```

## Membuat ulang PDF

```bash
pnpm pdf
```

Script [`scripts/generate-pdf.mjs`](scripts/generate-pdf.mjs) melakukan build, menjalankan `vite preview`,
lalu mencetak `/cv` dan `/book` dengan Edge/Chrome headless ke:

- `public/Abd-Rouf-CV.pdf`
- `public/Abd-Rouf-Portfolio.pdf`

Jika Python + [PyMuPDF](https://pymupdf.readthedocs.io) terpasang, gambar di PDF otomatis dikompres (sekitar 12 MB menjadi 2 MB).
Browser bisa diatur lewat variabel `CHROME_PATH`. Commit file PDF-nya, lalu deploy ulang.

## Stack

Vite, React 19, TypeScript, Tailwind CSS, Framer Motion. Deploy di Vercel (`vercel.json` mengatur SPA rewrite).

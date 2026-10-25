// Membuat PDF CV dan Portfolio Book dari halaman /cv dan /book.
// Pakai: pnpm pdf   (build, jalankan vite preview, lalu cetak via Edge/Chrome headless)
// Hasil disimpan ke public/ supaya ikut ter-deploy.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const PORT = 4179;
const BASE = `http://localhost:${PORT}`;
const targets = [
    { path: "/cv", out: "public/Abd-Rouf-CV.pdf" },
    { path: "/book", out: "public/Abd-Rouf-Portfolio.pdf" },
];

const browserCandidates = [
    process.env.CHROME_PATH,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
].filter(Boolean);

const browser = browserCandidates.find((p) => existsSync(p));
if (!browser) {
    console.error("Browser Chromium tidak ditemukan. Set CHROME_PATH ke msedge.exe / chrome.exe.");
    process.exit(1);
}

const run = (cmd, args) => {
    const r = spawnSync(cmd, args, { stdio: "inherit", shell: true });
    if (r.status !== 0) process.exit(r.status ?? 1);
};

const waitFor = async (url, timeoutMs = 20000) => {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        try {
            const res = await fetch(url);
            if (res.ok) return;
        } catch {
            // server belum siap
        }
        await new Promise((r) => setTimeout(r, 300));
    }
    throw new Error(`Server tidak merespons: ${url}`);
};

// Kompres gambar di PDF (12 MB -> ~2 MB) bila Python + PyMuPDF tersedia; jika tidak, dilewati.
const compressPy = `
import sys, os, pymupdf
src = sys.argv[1]; tmp = src + ".tmp"
d = pymupdf.open(src)
d.rewrite_images(dpi_threshold=160, dpi_target=150, quality=80, lossy=True, lossless=True)
d.save(tmp, garbage=4, deflate=True); d.close()
os.replace(tmp, src)
`;
const compress = (file) => {
    const r = spawnSync("python", ["-c", compressPy, file], { stdio: "ignore" });
    return r.status === 0;
};

if (!process.argv.includes("--skip-build")) run("pnpm", ["build"]);

const server = spawn("pnpm", ["exec", "vite", "preview", "--port", String(PORT), "--strictPort"], { shell: true, stdio: "ignore" });

try {
    await waitFor(BASE);
    for (const t of targets) {
        const out = resolve(t.out);
        console.log(`Mencetak ${t.path} -> ${t.out}`);
        spawnSync(browser, [
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            "--run-all-compositor-stages-before-draw",
            "--virtual-time-budget=15000",
            `--print-to-pdf=${out}`,
            `${BASE}${t.path}`,
        ], { stdio: "ignore" });
        if (!existsSync(out)) throw new Error(`Gagal membuat ${t.out}`);
        const compressed = compress(out);
        console.log(`  ${(statSync(out).size / 1024).toFixed(0)} KB${compressed ? " (terkompresi)" : ""}`);
    }
} finally {
    // Matikan vite preview (beserta proses anaknya di Windows)
    if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
    else server.kill();
}

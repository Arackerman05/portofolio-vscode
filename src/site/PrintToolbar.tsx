import { FiArrowLeft, FiDownload, FiPrinter } from "react-icons/fi";

// Toolbar melayang di halaman cetak; tidak ikut tercetak.
const PrintToolbar = ({ pdf, label }: { pdf: string; label: string }) => (
    <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-zinc-300 bg-white/90 px-5 py-3 text-sm backdrop-blur">
        <a href="/" className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-900">
            <FiArrowLeft /> Kembali ke portofolio
        </a>
        <div className="flex gap-2">
            <a href={pdf} download className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 text-zinc-700 hover:bg-zinc-100">
                <FiDownload /> Unduh {label}
            </a>
            <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-white hover:bg-zinc-700">
                <FiPrinter /> Cetak
            </button>
        </div>
    </div>
);

export default PrintToolbar;

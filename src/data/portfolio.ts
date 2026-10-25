// ====================================================================
// SUMBER DATA TUNGGAL PORTOFOLIO
// Dipakai oleh: halaman utama (/), CV (/cv), dan Portfolio Book (/book).
// Ubah isi di sini, maka web dan PDF ikut berubah.
// ====================================================================

export const profile = {
    name: "Abd. Rouf",
    fullTitle: "Product Engineer & Solution Architect",
    tagline: "Merancang arsitektur dan membangun produk digital end-to-end, dari ide, sistem, hingga dipakai pengguna nyata.",
    location: "Lumajang, Jawa Timur",
    status: "Mahasiswa S1 Informatika, Semester 7",
    campus: "ITB Widya Gama Lumajang",
    nim: "223140118",
    email: "arackerman05@gmail.com",
    whatsapp: "6283132974120",
    whatsappDisplay: "+62 831-3297-4120",
    // Ganti jika domain Vercel berubah
    site: "https://portofolio-vscode-beta.vercel.app",
    links: {
        github: "https://github.com/AbdurRouf05",
        linkedin: "https://www.linkedin.com/in/abdur-rouf-59aa23298/",
    },
    // Ringkasan singkat untuk hero & CV
    summary:
        "Mahasiswa Informatika semester 7 yang berperan sebagai arsitek sistem dan product engineer. Founder Kalibra OS (penerima pendanaan P2MW 2026 dan peserta KMI Expo XVII), pengembang aplikasi untuk klien industri, lembaga sertifikasi kampus, dan program pengabdian masyarakat. Terbiasa memimpin tim kecil dan mengirim produk sampai ke tahap produksi.",
    // Cerita "Tentang Saya" (paragraf)
    story: [
        "Perjalanan saya dimulai dari tugas kuliah sederhana: aplikasi antrian klinik dengan Java Swing di semester pertama. Dari situ saya belajar bahwa kode yang baik bukan sekadar berjalan, tetapi menyelesaikan masalah orang lain.",
        "Titik baliknya datang di semester 5, saat dipercaya menjadi Project Manager tim lima orang untuk KelontongSync. Saya belajar mengatur sprint, menyelesaikan konflik kode, dan menjaga tim tetap jalan. Sejak itu saya lebih banyak berperan di level arsitektur: memecah masalah menjadi desain sistem, model data, dan spesifikasi yang jelas.",
        "Hari ini saya membangun dengan alur kerja AI-augmented engineering. Saya merancang arsitektur dan spesifikasi, mengorkestrasi AI coding agent untuk mempercepat implementasi, lalu mereview, menguji, dan men-deploy hasilnya. Dengan cara ini saya bisa mengerjakan sistem sekelas ERP, platform sertifikasi BNSP, dan aplikasi mobile anti-fraud dalam waktu yang realistis untuk klien nyata.",
    ],
};

// File PDF hasil `pnpm pdf` (disimpan di /public)
export const pdfFiles = {
    cv: "/Abd-Rouf-CV.pdf",
    book: "/Abd-Rouf-Portfolio.pdf",
};

export const stats = [
    { value: "11+", label: "Sistem & aplikasi dibangun" },
    { value: "Rp 11,9 jt", label: "Pendanaan P2MW 2026" },
    { value: "7", label: "Tenant UMKM berbayar Kalibra OS" },
    { value: "4", label: "Mitra & klien institusi" },
];

// --------------------------------------------------------------------
// PERJALANAN (TIMELINE) — urut dari terbaru
// --------------------------------------------------------------------
export type JourneyKind = "prestasi" | "kerja" | "pengabdian" | "kuliah" | "lomba";

export interface JourneyItem {
    period: string;
    title: string;
    org: string;
    kind: JourneyKind;
    description: string;
    project?: string; // slug proyek terkait
}

export const journey: JourneyItem[] = [
    {
        period: "Sep – Okt 2026",
        title: "Peserta KMI Expo XVII",
        org: "Universitas Jenderal Soedirman, Purwokerto",
        kind: "prestasi",
        description: "Mewakili ITB Widya Gama Lumajang sebagai tim penerima P2MW 2026 dan memamerkan Kalibra OS di ajang Kewirausahaan Mahasiswa Indonesia tingkat nasional.",
        project: "kalibra",
    },
    {
        period: "2026",
        title: "Lead Fullstack Architect, LSP-Smart",
        org: "LSP ITB Widya Gama Lumajang (kontrak kerja)",
        kind: "kerja",
        description: "Memimpin perancangan platform asesmen dan sertifikasi profesi berstandar BNSP 2023: monorepo NestJS + Next.js, 35 tabel PostgreSQL, dan rule engine MAPA.02.",
        project: "lsp-smart",
    },
    {
        period: "2026",
        title: "Penerima Pendanaan P2MW 2026",
        org: "Kemdiktisaintek RI",
        kind: "prestasi",
        description: "Kalibra OS lolos Program Pembinaan Mahasiswa Wirausaha kategori Bisnis Digital dengan dana Rp 11,9 juta. Selama program, tenant berbayar tumbuh dari 2 menjadi 7 UMKM kuliner.",
        project: "kalibra",
    },
    {
        period: "2026",
        title: "Tim Pengembang Hibah PMM (pengganti KKN)",
        org: "Hibah Dosen Pengabdian Mahasiswa kepada Masyarakat",
        kind: "pengabdian",
        description: "Bergabung dalam program hibah dosen untuk warga terdampak erupsi Semeru: membangun aplikasi peringatan dini EWS Semeru dan website Desa Huntap Sumbermujur beserta e-katalog UMKM.",
        project: "ews-semeru",
    },
    {
        period: "2026",
        title: "Kerja Praktik: Sistem Informasi Desa",
        org: "Pemerintah Desa Sumberanyar, Lumajang",
        kind: "pengabdian",
        description: "Memimpin tim magang membangun portal desa: transparansi APBDes, layanan administrasi, peta wilayah, ruang pengaduan, dan cek bansos.",
        project: "sid-sumberanyar",
    },
    {
        period: "Jan – Feb 2026",
        title: "Peserta Flutter Fusion 2026",
        org: "GDG on Campus ISTTS (Google Developer Groups), Surabaya",
        kind: "lomba",
        description: "Kompetisi aplikasi mobile Flutter dengan integrasi AI dan Cloud. Membawa Sinergo, aplikasi presensi offline-first untuk wilayah blank spot dengan validasi lokasi, swafoto, dan deteksi fake GPS.",
        project: "seagma",
    },
    {
        period: "2025 – 2026",
        title: "Lead Mobile Developer, Seagma Presensi",
        org: "PT Semeru Agung Mandiri",
        kind: "kerja",
        description: "Membangun aplikasi presensi karyawan lapangan dengan geofencing GPS, anti-fake GPS dan root detection, verifikasi swafoto, serta sinkronisasi offline-first.",
        project: "seagma",
    },
    {
        period: "2025 – sekarang",
        title: "Founder & CEO, Kalibra OS",
        org: "Startup ERP & POS untuk UMKM F&B",
        kind: "kerja",
        description: "Membangun ERP kuliner dengan kasir offline-first, stok bahan baku berbasis resep (BOM), dan lisensi beli putus yang ramah arus kas UMKM.",
        project: "kalibra",
    },
    {
        period: "Semester 5",
        title: "Project Manager & Lead Backend, KelontongSync",
        org: "Mata kuliah Manajemen Proyek TI",
        kind: "kuliah",
        description: "Pertama kali memimpin tim 5 developer dengan Agile Scrum dan Git Flow. Bertanggung jawab atas code review, merge, dan rilis SaaS POS multi-cabang.",
        project: "kelontong-sync",
    },
    {
        period: "Semester 1 – 4",
        title: "Fondasi: algoritma, OOP, dan sistem keputusan",
        org: "S1 Informatika, ITB Widya Gama Lumajang",
        kind: "kuliah",
        description: "Membangun aplikasi desktop Java: sistem antrian klinik dengan hybrid data access, lalu sistem pendukung keputusan metode SAW.",
        project: "antrian-klinik",
    },
];

// --------------------------------------------------------------------
// PROYEK (STUDI KASUS)
// --------------------------------------------------------------------
export type ProjectContext = "Startup" | "Klien" | "Kontrak" | "Pengabdian" | "Kuliah";

export interface ProjectImage {
    src: string;
    caption: string;
}

export interface Project {
    slug: string;
    title: string;
    subtitle: string;
    period: string;
    context: ProjectContext;
    org: string;
    role: string;
    featured: boolean;
    mobile?: boolean; // screenshot berorientasi potret
    badge?: string;
    problem: string;
    solution: string;
    impact: string[];
    features: string[];
    challenge: string;
    stack: string[];
    links: { github?: string; demo?: string };
    images: ProjectImage[];
}

const img = (slug: string, n: number, caption: string): ProjectImage => ({
    src: `/projects/${slug}/${String(n).padStart(2, "0")}.webp`,
    caption,
});

export const projects: Project[] = [
    {
        slug: "kalibra",
        title: "Kalibra OS",
        subtitle: "ERP & POS offline-first untuk UMKM Food & Beverage",
        period: "2025 – sekarang",
        context: "Startup",
        org: "Kalibra OS · P2MW 2026",
        role: "Founder & CEO · Product Architect",
        featured: true,
        badge: "Didanai P2MW 2026",
        problem: "UMKM kuliner kehilangan uang karena stok bahan baku tidak akurat, kasir berhenti saat internet mati, dan biaya langganan software bulanan yang memberatkan.",
        solution: "ERP kuliner dengan kasir offline-first yang otomatis sinkron saat online, mesin stok berbasis resep (BOM) yang memotong gramasi bahan per pesanan, dan model lisensi beli putus.",
        impact: [
            "Lolos pendanaan P2MW 2026 Kemdiktisaintek (Rp 11,9 juta)",
            "Tenant berbayar tumbuh dari 2 menjadi 7 UMKM kuliner (+250%)",
            "Dipamerkan di KMI Expo XVII, Universitas Jenderal Soedirman",
            "Tersedia sebagai web app dan aplikasi Android (Capacitor)",
        ],
        features: [
            "Kasir offline-first dengan antrean sinkronisasi otomatis",
            "Stok presisi berbasis resep (Bill of Materials) dan HPP per porsi",
            "Reorder point, stock opname, dan pencatatan waste",
            "Laporan laba rugi, arus kas, dan jurnal akuntansi",
            "Manajemen shift kasir dan printer thermal",
        ],
        challenge: "Menjamin transaksi kasir lokal tetap berjalan tanpa internet, lalu menyinkronkan potongan stok resep multi-varian ke server tanpa konflik saat beberapa perangkat online kembali.",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Capacitor", "Tailwind CSS"],
        links: {},
        images: [
            img("kalibra", 1, "Landing page dan penawaran lisensi beli putus"),
            img("kalibra", 2, "Dasbor analitik omzet, laba, dan produk terlaris"),
            img("kalibra", 3, "Kasir offline-first dengan potongan stok otomatis"),
            img("kalibra", 4, "Konfigurasi resep bahan baku (BOM)"),
            img("kalibra", 5, "Laporan laba rugi dan arus kas"),
            img("kalibra", 6, "Peringatan stok minimum (reorder point)"),
        ],
    },
    {
        slug: "lsp-smart",
        title: "LSP-Smart",
        subtitle: "Platform asesmen & sertifikasi profesi standar BNSP 2023",
        period: "2026",
        context: "Kontrak",
        org: "LSP ITB Widya Gama Lumajang",
        role: "Lead Fullstack Architect",
        featured: true,
        badge: "Kontrak profesional",
        problem: "Proses sertifikasi profesi berbasis kertas lambat, berkas mudah hilang, dan rawan tidak konsisten dengan regulasi BNSP 2023 yang kompleks.",
        solution: "Platform terpadu untuk empat peran (admin, asesi, asesor, komite) yang mengotomasi siklus sertifikasi end-to-end, dari pendaftaran hingga berita acara.",
        impact: [
            "Arsitektur monorepo enterprise dengan 35 tabel relasional",
            "Mendukung 25+ variasi formulir instrumen BNSP lewat JSONB dinamis",
            "Tanda tangan digital dengan verifikasi publik via QR code",
        ],
        features: [
            "Smart Rule Engine MAPA.02 untuk memilih paket instrumen asesmen",
            "Tiga jalur bukti BNSP 2023 (observasi, terstruktur, portofolio)",
            "Snapshot engine untuk membekukan skema saat pendaftaran disetujui",
            "Impor unit kompetensi dari Excel dengan validasi berlapis",
            "Dasbor sidang pleno dan berita acara otomatis",
        ],
        challenge: "Menerjemahkan logika regulasi BNSP ke rule engine yang presisi, serta menjaga worker latar belakang tetap andal saat menghasilkan laporan PDF bervolume besar.",
        stack: ["NestJS", "Next.js", "PostgreSQL", "Prisma", "Turborepo", "BullMQ + Redis", "MinIO", "Docker"],
        links: {},
        images: [
            img("lsp-smart", 1, "Beranda publik platform LSP-Smart"),
            img("lsp-smart", 2, "Dasbor administrator LSP"),
            img("lsp-smart", 3, "Matriks pemetaan instrumen asesmen (MAPA.02)"),
            img("lsp-smart", 4, "Portal masuk administrator"),
        ],
    },
    {
        slug: "seagma",
        title: "Seagma Presensi & Sinergo",
        subtitle: "Presensi mobile anti-fraud untuk karyawan lapangan",
        period: "2025 – 2026",
        context: "Klien",
        org: "PT Semeru Agung Mandiri · Flutter Fusion 2026",
        role: "Lead Mobile Developer & System Architect",
        featured: true,
        mobile: true,
        badge: "Klien industri",
        problem: "Absensi manual dan sidik jari untuk ratusan pekerja di lokasi proyek rawan antre, titip absen, dan manipulasi lokasi dengan aplikasi fake GPS.",
        solution: "Aplikasi presensi yang memvalidasi radius lokasi, mendeteksi fake GPS dan root, mengambil swafoto langsung, dan tetap bekerja tanpa sinyal. Versi Sinergo dibawa ke kompetisi Flutter Fusion 2026.",
        impact: [
            "Dikembangkan untuk kebutuhan operasional karyawan PT Semeru Agung Mandiri",
            "Dibawa sebagai Sinergo ke Flutter Fusion 2026 (GDG on Campus ISTTS)",
            "Keamanan berlapis: geofencing, anti-mock location, NTP time sync",
        ],
        features: [
            "Clock in/out dengan geofencing GPS dan verifikasi swafoto",
            "Deteksi fake GPS, root/jailbreak, dan manipulasi jam",
            "Offline-first dengan database lokal Isar dan antrean sinkronisasi",
            "Manajemen shift, izin, cuti, dan lembur",
            "Dasbor analitik dan panel admin HRD",
        ],
        challenge: "Mengamankan presensi di level native Android/iOS tanpa membuat aplikasi lambat, sambil menjaga Clean Architecture tetap rapi di banyak varian perangkat karyawan.",
        stack: ["Flutter", "Dart", "GetX", "PocketBase", "Isar", "Geolocator"],
        links: { github: "https://github.com/AbdurRouf05/sinergo-absensi" },
        images: [
            img("seagma", 1, "Dasbor karyawan dan status kehadiran"),
            img("seagma", 2, "Presensi dengan geofencing dan swafoto"),
            img("seagma", 3, "Analitik kehadiran"),
            img("seagma", 4, "Panel admin & HRD"),
        ],
    },
    {
        slug: "ews-semeru",
        title: "EWS Semeru",
        subtitle: "Aplikasi peringatan dini erupsi Gunung Semeru",
        period: "2026",
        context: "Pengabdian",
        org: "Hibah PMM (pengganti KKN)",
        role: "Lead Mobile Developer",
        featured: true,
        mobile: true,
        badge: "Hibah PMM",
        problem: "Informasi bencana untuk warga lereng Semeru masih tersebar lewat grup obrolan yang rawan simpang siur dan memicu kepanikan.",
        solution: "Aplikasi mobile yang menyajikan status level aktivitas gunung, rekomendasi zona aman, live CCTV kawah, riwayat aktivitas, dan navigasi rute evakuasi berbasis GPS.",
        impact: [
            "Dibangun untuk warga terdampak erupsi Semeru lewat program hibah dosen",
            "Satu sumber informasi resmi: status, zona bahaya, dan jalur evakuasi",
            "Desain kontras tinggi agar terbaca di siang terik maupun malam",
        ],
        features: [
            "Status level aktivitas (Normal hingga Awas) sesuai data PVMBG",
            "Rekomendasi radius aman dan SOP darurat",
            "Live CCTV kawah Semeru",
            "Peta rute evakuasi ke shelter terdekat (OpenStreetMap)",
        ],
        challenge: "Menjaga data status tetap mengalir saat sinyal seluler di lereng gunung tidak stabil, sekaligus hemat baterai saat merender peta dan video langsung.",
        stack: ["Flutter", "Riverpod", "PocketBase", "Flutter Map", "Geolocator"],
        links: {},
        images: [
            img("ews", 1, "Beranda: status aktivitas dan peringatan"),
            img("ews", 2, "Live CCTV kawah"),
            img("ews", 3, "Peta rute evakuasi"),
            img("ews", 4, "Rekomendasi keselamatan"),
        ],
    },
    {
        slug: "huntap",
        title: "Website Desa Huntap Sumbermujur",
        subtitle: "Portal desa relokasi Semeru, museum digital, dan e-katalog UMKM",
        period: "2026",
        context: "Pengabdian",
        org: "Hibah PMM (pengganti KKN)",
        role: "Fullstack Web Developer",
        featured: false,
        badge: "Hibah PMM",
        problem: "Warga hunian tetap korban erupsi Semeru belum punya wadah untuk kabar desa, arsip sejarah bencana, dan promosi produk UMKM.",
        solution: "Platform dengan tiga peran (publik, mitra toko UMKM, admin): berita, galeri, museum digital relokasi, dan marketplace UMKM dengan order via WhatsApp.",
        impact: [
            "Museum digital yang mengarsipkan sejarah relokasi warga",
            "UMKM warga bisa mengelola lapak dan produk secara mandiri",
        ],
        features: [
            "Berita dan galeri kegiatan warga",
            "Museum digital relokasi Semeru",
            "Marketplace UMKM dengan portal mitra toko",
            "Control panel administrator",
        ],
        challenge: "Menggabungkan tiga ekosistem peran dalam satu aplikasi Next.js yang aman, cepat, dan tetap ramah bagi warga desa.",
        stack: ["Next.js", "TypeScript", "PocketBase", "Tailwind CSS", "Radix UI"],
        links: { demo: "https://desa-huntap.vercel.app" },
        images: [
            img("huntap", 1, "Beranda portal Huntap"),
            img("huntap", 2, "Museum digital relokasi Semeru"),
            img("huntap", 3, "Marketplace UMKM warga"),
            img("huntap", 4, "Kabar dan berita desa"),
        ],
    },
    {
        slug: "sid-sumberanyar",
        title: "Sistem Informasi Desa Sumberanyar",
        subtitle: "Portal keterbukaan informasi dan layanan desa",
        period: "2026",
        context: "Pengabdian",
        org: "Kerja Praktik · Desa Sumberanyar",
        role: "Lead Fullstack Developer (tim magang)",
        featured: false,
        problem: "Informasi publik, transparansi anggaran, dan layanan administrasi desa masih konvensional dan harus tatap muka.",
        solution: "Portal desa dengan visualisasi APBDes, panduan layanan surat, peta wilayah, ruang pengaduan warga, dan cek penerima bansos.",
        impact: [
            "Transparansi APBDes yang bisa diakses warga kapan saja",
            "Dioptimalkan agar ringan di koneksi internet pedesaan",
        ],
        features: [
            "Transparansi APBDes interaktif",
            "Panduan layanan administrasi",
            "Peta wilayah dan batas dusun",
            "Ruang lapor dan cek bansos",
        ],
        challenge: "Membuat antarmuka yang sederhana untuk warga dengan beragam tingkat literasi digital, tanpa mengorbankan kecepatan di jaringan lambat.",
        stack: ["Next.js", "TypeScript", "PocketBase", "Recharts", "Tiptap"],
        links: {},
        images: [
            img("sumberanyar", 1, "Beranda portal desa"),
            img("sumberanyar", 2, "Transparansi APBDes"),
            img("sumberanyar", 3, "Peta wilayah desa"),
            img("sumberanyar", 4, "Cek bansos mandiri"),
        ],
    },
    {
        slug: "satudetik",
        title: "Satudetik.online",
        subtitle: "Portal berita digital dengan headless CMS",
        period: "2025 – 2026",
        context: "Klien",
        org: "Media siber Satudetik",
        role: "Lead Fullstack Developer & System Architect",
        featured: false,
        problem: "Media berita daring membutuhkan situs yang cepat, tahan lonjakan pembaca, dan punya alur kerja redaksi yang rapi.",
        solution: "Portal berita dengan CMS multi-penulis, audio pembaca berita, SEO dinamis, dan rendering SSR/ISR untuk kecepatan muat sub-detik.",
        impact: ["Live di satudetik.online", "Integrasi Google Gemini API untuk fitur konten"],
        features: [
            "Beranda dengan headline, breaking news, dan rubrik",
            "Halaman artikel dengan audio reader",
            "CMS redaksi dengan editor rich text",
            "Metadata SEO otomatis",
        ],
        challenge: "Menjaga skor Core Web Vitals tetap tinggi untuk SEO sambil menyediakan CMS yang mudah dipakai jurnalis.",
        stack: ["Next.js", "TypeScript", "PocketBase", "Gemini API", "Tiptap", "Zod"],
        links: { demo: "https://satudetik.online" },
        images: [
            img("satudetik", 1, "Beranda portal berita"),
            img("satudetik", 2, "Halaman artikel"),
            img("satudetik", 3, "Profil redaksi"),
        ],
    },
    {
        slug: "kelontong-sync",
        title: "KelontongSync",
        subtitle: "SaaS POS & inventaris multi-cabang untuk toko kelontong",
        period: "Semester 5",
        context: "Kuliah",
        org: "Manajemen Proyek TI",
        role: "Project Manager & Lead Backend",
        featured: false,
        problem: "Toko kelontong butuh kasir dan stok yang rapi lintas cabang, tanpa sistem yang rumit.",
        solution: "SaaS POS multi-tenant dengan kasir barcode, inventaris per cabang, laporan penjualan, dan portal super admin. Dikerjakan tim 5 orang dengan Scrum.",
        impact: ["Pengalaman pertama memimpin tim 5 developer", "Rilis stabil tepat waktu dengan Git Flow terstruktur"],
        features: ["Kasir barcode", "Inventaris multi-cabang", "Dasbor dan laporan penjualan", "Portal super admin & kuota tenant"],
        challenge: "Mengoordinasikan modul dari lima developer, mereview kode, dan menyelesaikan konflik merge tanpa menghambat ritme sprint.",
        stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
        links: { github: "https://github.com/AbdurRouf05/kelontong-sync", demo: "https://kelontong-sync.vercel.app" },
        images: [
            img("kelontong-sync", 1, "Landing page"),
            img("kelontong-sync", 2, "Dasbor KPI"),
            img("kelontong-sync", 3, "Kasir POS"),
            img("kelontong-sync", 4, "Manajemen inventaris"),
        ],
    },
    {
        slug: "prediksi-rumah",
        title: "Prediksi Harga Rumah",
        subtitle: "Dashboard machine learning multi-kota",
        period: "Semester 6",
        context: "Kuliah",
        org: "Data Science",
        role: "Data Scientist",
        featured: false,
        problem: "Harga rumah sering ditentukan secara subjektif sehingga merugikan pembeli maupun penjual.",
        solution: "Pipeline data science lengkap: scraping 1.010 listing, pembersihan outlier IQR, perbandingan Linear Regression, Random Forest, dan Neural Network, lalu dashboard Streamlit.",
        impact: ["Model terbaik Random Forest dengan analisis feature importance", "Prediksi terpisah untuk Jakarta, Surabaya, dan Lumajang"],
        features: ["Web scraping Selenium", "EDA interaktif", "Perbandingan tiga model", "Form prediksi real-time"],
        challenge: "Menangani distribusi harga yang sangat miring dan outlier ekstrem tanpa merusak stabilitas model.",
        stack: ["Python", "Scikit-learn", "TensorFlow", "Pandas", "Streamlit", "Plotly"],
        links: { github: "https://github.com/AbdurRouf05/prediksi_harga_rumah" },
        images: [
            img("prediksi-rumah", 1, "Dashboard dan form parameter"),
            img("prediksi-rumah", 2, "Hasil prediksi dan perbandingan model"),
            img("prediksi-rumah", 3, "Eksplorasi data"),
        ],
    },
    {
        slug: "spk-saw",
        title: "SPK Metode SAW",
        subtitle: "Sistem pendukung keputusan multikriteria",
        period: "Semester 4",
        context: "Kuliah",
        org: "Sistem Pendukung Keputusan",
        role: "Solo Developer",
        featured: false,
        problem: "Keputusan multikriteria yang dihitung manual rawan bias dan tidak konsisten.",
        solution: "Aplikasi desktop dengan kriteria dinamis (benefit/cost), normalisasi matriks SAW otomatis, perangkingan, dan riwayat perhitungan.",
        impact: ["Mode offline (H2) dan online (MySQL)"],
        features: ["Kriteria dan bobot dinamis", "Normalisasi & perangkingan otomatis", "Riwayat perhitungan"],
        challenge: "Menerapkan rumus SAW secara akurat untuk kriteria yang berlawanan dan mendukung dua jenis database.",
        stack: ["Java", "Swing", "MySQL", "H2"],
        links: { github: "https://github.com/AbdurRouf05/spk-metode-saw-java" },
        images: [img("spk-saw", 1, "Menu utama"), img("spk-saw", 2, "Hasil perangkingan")],
    },
    {
        slug: "antrian-klinik",
        title: "Sistem Antrian Klinik",
        subtitle: "Aplikasi desktop registrasi dan antrian pasien",
        period: "Semester 1",
        context: "Kuliah",
        org: "Algoritma & Pemrograman",
        role: "Solo Developer",
        featured: false,
        problem: "Antrian klinik manual menyebabkan penumpukan pasien dan data pelayanan yang mudah hilang.",
        solution: "Aplikasi desktop untuk registrasi pasien, alokasi dokter spesialis, nomor antrian otomatis, dan pemantauan antrian.",
        impact: ["Proyek pertama: fondasi OOP dan desain lapisan data"],
        features: ["Registrasi pasien", "Alokasi dokter", "Nomor antrian otomatis", "Tabel antrian"],
        challenge: "Membuat lapisan data yang bisa beralih antara memori lokal dan MySQL tanpa mengubah logika antarmuka.",
        stack: ["Java", "Swing", "JDBC", "MySQL"],
        links: { github: "https://github.com/AbdurRouf05/sistem-antrian-klinik-java" },
        images: [img("antrian-klinik", 1, "Registrasi pasien"), img("antrian-klinik", 2, "Daftar antrian")],
    },
];

// --------------------------------------------------------------------
// PRESTASI & KEGIATAN
// --------------------------------------------------------------------
export interface Achievement {
    year: string;
    title: string;
    org: string;
    detail: string;
    type: "Pendanaan" | "Kompetisi" | "Pameran" | "Pengabdian" | "Profesional";
}

export const achievements: Achievement[] = [
    {
        year: "2026",
        title: "Penerima Pendanaan P2MW 2026",
        org: "Kemdiktisaintek RI",
        detail: "Kalibra OS, kategori Bisnis Digital. Peran: CEO & Project Manager.",
        type: "Pendanaan",
    },
    {
        year: "2026",
        title: "Peserta KMI Expo XVII",
        org: "Universitas Jenderal Soedirman, Purwokerto",
        detail: "Pameran Kewirausahaan Mahasiswa Indonesia, 29 Sep – 1 Okt 2026.",
        type: "Pameran",
    },
    {
        year: "2026",
        title: "Peserta Flutter Fusion 2026",
        org: "GDG on Campus ISTTS, Surabaya",
        detail: "Kompetisi aplikasi Flutter + AI + Cloud dari komunitas Google Developer Groups. Aplikasi: Sinergo.",
        type: "Kompetisi",
    },
    {
        year: "2026",
        title: "Tim Hibah Pengabdian Masyarakat (PMM)",
        org: "Hibah dosen, ITB Widya Gama Lumajang",
        detail: "Program pengganti KKN: EWS Semeru dan Website Desa Huntap Sumbermujur.",
        type: "Pengabdian",
    },
    {
        year: "2026",
        title: "Kontrak Pengembangan LSP-Smart",
        org: "LSP ITB Widya Gama Lumajang",
        detail: "Lead architect platform sertifikasi profesi standar BNSP 2023.",
        type: "Profesional",
    },
];

// --------------------------------------------------------------------
// KEAHLIAN
// --------------------------------------------------------------------
export const skillGroups = [
    {
        title: "Arsitektur & Produk",
        description: "Menerjemahkan masalah bisnis menjadi sistem.",
        items: ["System Design", "Offline-First Architecture", "Clean Architecture", "Database Design", "Monorepo", "Agile / Scrum", "Project Management"],
    },
    {
        title: "AI-Augmented Engineering",
        description: "Membangun lebih cepat dengan AI, tanpa mengorbankan kualitas.",
        items: ["Claude Code", "AI Agent Orchestration", "Spec & Prompt Engineering", "Google Gemini API", "Code Review & QA"],
    },
    {
        title: "Web & Backend",
        description: "",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NestJS", "Prisma", "Drizzle ORM", "Zod"],
    },
    {
        title: "Mobile",
        description: "",
        items: ["Flutter", "Dart", "GetX", "Riverpod", "Isar", "Capacitor"],
    },
    {
        title: "Data & Infrastruktur",
        description: "",
        items: ["PostgreSQL", "PocketBase", "Supabase", "MySQL", "Redis / BullMQ", "Docker", "Vercel", "Git"],
    },
    {
        title: "Data Science",
        description: "",
        items: ["Python", "Pandas", "Scikit-learn", "TensorFlow", "Streamlit"],
    },
];

// --------------------------------------------------------------------
// PENDIDIKAN
// --------------------------------------------------------------------
export const education = [
    {
        school: "Institut Teknologi dan Bisnis Widya Gama Lumajang",
        degree: "S1 Informatika",
        period: "2022 – sekarang",
        note: "Semester 7. Kerja praktik di Desa Sumberanyar, pengabdian masyarakat lewat Hibah PMM.",
    },
    {
        school: "MA Raudhlatul Ulum",
        degree: "Madrasah Aliyah",
        period: "2019 – 2022",
        note: "",
    },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);

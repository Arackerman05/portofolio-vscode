/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vscode: {
          bg: '#1e1e1e',          // Background editor utama
          sidebar: '#252526',     // Sidebar explorer
          activityBar: '#333333', // Bar ikon paling kiri
          header: '#1e1e1e',      // Header tab
          text: '#d4d4d4',        // Warna teks umum
          comment: '#6a9955',     // Warna komentar hijau
          keyword: '#569cd6',     // Warna keyword biru (const, let)
          string: '#ce9178',      // Warna string oranye
          function: '#dcdcaa',    // Warna fungsi kuning
          number: '#b5cea8',      // Warna angka
          accent: '#007acc',      // Warna biru VS Code (status bar)
        },
        // Halaman utama: ikut tema terang/gelap (variabel di src/index.css)
        canvas: 'var(--bg)',
        fg: 'var(--fg)',
        mute: 'color-mix(in srgb, var(--fg) 58%, transparent)',
        line: 'color-mix(in srgb, var(--fg) 16%, transparent)',
        faint: 'color-mix(in srgb, var(--fg) 6%, transparent)',
        accent: '#FF5B1F',
        ink: '#121110',
        paper: '#ECE9E2',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['Consolas', 'Monaco', 'Courier New', 'monospace'],
        code: ['"JetBrains Mono"', 'Consolas', 'monospace'],
        grotesk: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
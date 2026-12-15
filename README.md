# Preddiee — Landing Page

Landing page resmi **Preddiee**, software HRIS Indonesia untuk mengelola absensi, jadwal shift, cuti, lembur, dan payroll (PPh 21 TER & 5 program BPJS) yang dilengkapi **prediksi ketidakhadiran berbasis AI** serta fleksibel dikustomisasi sesuai aturan perusahaan.

## Fitur & Section Landing Page

- **Navbar & Hero Arsitektural** — Navigasi sticky deep navy (`#0B162C`) dengan active-section indicator, latar fotografi arsitektur kaca korporat, serta pratinjau langsung **Portal Admin HR (Web)** dan **Portal Karyawan (Mobile)** berdampingan.
- **Marquee Sektor Industri** — Menampilkan cakupan sektor operasional seperti manufaktur, ritel & F&B, logistik, kesehatan, hingga konstruksi.
- **Strip Fitur Utama** — 4 kolom fitur inti (Absensi GPS + selfie & shift, Prediksi ketidakhadiran AI 7 hari, Payroll otomatis PPh 21 TER & BPJS, dan Kustomisasi kebijakan).
- **Interactive Workspace** — Pratinjau interaktif antar modul (Absensi & Shift, Prediksi AI, Payroll & Slip Gaji, serta Database Karyawan & Pengajuan) untuk tampilan web dan mobile.
- **Alur Implementasi** — 3 tahap penerapan Preddiee berdampingan visual arsitektur kaca korporat.
- **Evaluasi & Faktor Prediksi AI** — Band gelap deep navy dengan metrik peringatan dini 7 hari kerja, 5 indikator risiko utama, dan 3 tingkat prioritas tindak lanjut.
- **Perbandingan & Keamanan Data** — Tabel perbandingan HRIS standar vs Preddiee serta pilar hak akses peran, opsi cloud/on-premise, dan bantuan migrasi.
- **Ekosistem Modul & Perspektif Peran** — Grid 8 modul terintegrasi dan ringkasan manfaat bagi Tim HR, Karyawan, serta Admin & Manajemen.
- **Pilihan Paket, FAQ & Form Jadwal Demo** — Perbandingan paket (*HRIS Standar* dan *HRIS + Prediksi AI*) dengan auto-pilih paket ke formulir demo, FAQ 2 kolom, serta tombol **Kirim lewat email** dan **Salin ringkasan**.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack, `cacheComponents`) + **React 19**
- **Bahasa:** TypeScript 5
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/turbopack`)
- **Animasi:** [Motion](https://motion.dev/) (`motion/react`)
- **Ikon:** [Lucide React](https://lucide.dev/)
- **Komponen Interaktif:** [React Bits](https://reactbits.dev/) melalui registry `@react-bits` di `components.json`

## Prasyarat

- **Node.js** versi 20 atau lebih baru
- **npm** (atau package manager yang kompatibel)

## Memulai

1. Clone repositori:

```bash
git clone https://github.com/ddfrnnd/Preddiee.git
cd Preddiee
```

2. Install dependencies:

```bash
npm install
```

3. Jalankan development server:

```bash
npm run dev
```

4. Buka [http://localhost:3000](http://localhost:3000) di browser.

## Scripts

| Perintah | Deskripsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan lokal |
| `npm run build` | Membangun aplikasi untuk produksi |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run lint` | Menjalankan pengecekan ESLint |

## Struktur Proyek

```text
public/
├── favicon.svg
├── logo-preddie.png
├── images/                  # Fotografi arsitektur kaca korporat (Hero, Workflow, CTA)
└── mockups/                 # Tangkapan layar Portal Admin HR (web) & Portal Karyawan (mobile)

src/
├── app/
│   ├── globals.css          # Konfigurasi token tema institutional navy, tipografi, dan aksesibilitas
│   ├── layout.tsx           # Root layout, font Geist & Geist Mono, metadata SEO, MotionProvider
│   └── page.tsx             # Komposisi seluruh section landing page
├── components/
│   ├── CountUp.tsx          # Komponen animasi angka metrik (React Bits)
│   ├── LogoLoop.tsx         # Komponen marquee sektor industri (React Bits)
│   ├── brand/               # Logo & wordmark Preddiee
│   ├── mockups/             # Frame mockup dashboard web & mobile HRIS
│   ├── motion/              # MotionProvider & helper scroll reveal / progress bar
│   ├── sections/            # Seluruh section halaman (Navbar, Hero, Workspace, Pricing, FAQ, Footer, dll.)
│   └── ui/                  # Komponen kontrol inti (ActionButton)
├── data/
│   └── preddie.ts           # Sumber data terpusat (navigasi, fitur, metrik AI, paket, FAQ, footer)
└── lib/
    └── utils.ts             # Helper cn() (clsx + tailwind-merge)
```

## Kustomisasi Konten & Komponen

- **Konten & Copywriting:** Sebagian besar teks fitur, sektor industri, modul workspace, metrik AI, paket, FAQ, dan tautan footer dapat diubah langsung di `src/data/preddie.ts`.
- **Menambah Komponen React Bits:** Registry `@react-bits` sudah terdaftar di `components.json`. Gunakan varian TypeScript + Tailwind (`-TS-TW`):

```bash
npx shadcn@latest add @react-bits/<ComponentName>-TS-TW
```

> Catatan untuk Next.js App Router: pastikan direktif `"use client";` berada di baris paling atas komponen React Bits yang memakai React hooks, animasi browser, atau canvas/WebGL.

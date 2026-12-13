# Preddiee — Landing Page

Landing page resmi **Preddiee**, software HRIS Indonesia untuk mengelola absensi, jadwal shift, cuti, lembur, dan payroll (PPh 21 TER & 5 program BPJS) yang dilengkapi **prediksi ketidakhadiran berbasis AI** serta fleksibel dikustomisasi sesuai aturan perusahaan.

## Fitur & Section Landing Page

- **Hero & Preview Dual Portal** — Latar langit animasi dengan efek parallax scroll serta pratinjau langsung **Portal Admin HR (Web)** dan **Portal Karyawan (Mobile)**.
- **Marquee Sektor Industri** — Menampilkan cakupan sektor operasional seperti manufaktur, ritel & F&B, logistik, kesehatan, hingga konstruksi.
- **Bento Fitur Utama** — Sorotan absensi GPS + selfie & shift, prediksi ketidakhadiran AI 7 hari ke depan, payroll otomatis PPh 21 TER & BPJS, dan kustomisasi kebijakan.
- **Alur Implementasi** — Ringkasan 3 tahap penerapan Preddiee di perusahaan.
- **Interactive Workspace** — Pratinjau interaktif antar modul (Absensi & Shift, Prediksi AI, Payroll & Slip Gaji, serta Database Karyawan & Pengajuan) untuk tampilan web dan mobile.
- **Evaluasi & Faktor Prediksi AI** — Metrik utama peringatan dini 7 hari kerja beserta 5 indikator risiko yang dibaca model AI.
- **Perbandingan & Keamanan Data** — Perbandingan HRIS standar vs Preddiee serta pilar hak akses peran, opsi cloud/on-premise, dan bantuan migrasi.
- **Ekosistem Modul & Perspektif Peran** — Visualisasi keterhubungan modul dan manfaat bagi Tim HR, Karyawan, serta Admin & Manajemen.
- **Pilihan Paket, FAQ & Form Jadwal Demo** — Perbandingan paket (*HRIS Standar* dan *HRIS + Prediksi AI*), daftar pertanyaan umum, serta formulir permintaan demo.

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
├── images/                  # Aset gambar latar langit & efek awan
└── mockups/                 # Tangkapan layar Portal Admin HR (web) & Portal Karyawan (mobile)

src/
├── app/
│   ├── globals.css          # Konfigurasi tema, warna brand, dan styling global
│   ├── layout.tsx           # Root layout, font Geist, metadata SEO, dan MotionProvider
│   └── page.tsx             # Komposisi seluruh section landing page
├── components/
│   ├── BlurText.tsx         # Komponen animasi teks (React Bits)
│   ├── CountUp.tsx          # Komponen animasi angka metrik (React Bits)
│   ├── LogoLoop.tsx         # Komponen marquee/loop (React Bits)
│   ├── Magnet.tsx           # Efek magnetik tombol CTA (React Bits)
│   ├── SpotlightCard.tsx    # Kartu interaktif dengan sorotan kursor (React Bits)
│   ├── brand/               # Logo & wordmark Preddiee
│   ├── mockups/             # Frame mockup dashboard web & mobile HRIS
│   ├── motion/              # MotionProvider & helper scroll reveal / progress bar
│   ├── sections/            # Seluruh section halaman (Navbar, Hero, Workspace, Pricing, FAQ, Footer, dll.)
│   └── visuals/             # Latar langit animasi (AnimatedSkyBackdrop)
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

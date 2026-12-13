# Preddie Landing Page

Project landing page **Preddie** dibangun dengan:

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Motion** (`motion/react`) untuk animasi
- **React Bits** via shadcn CLI (`@react-bits` registry di `components.json`)

## Menjalankan Project

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Menambah Komponen React Bits

Registry `@react-bits` sudah dikonfigurasi di `components.json`. Gunakan varian TypeScript + Tailwind (`-TS-TW`):

```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

> Catatan untuk Next.js App Router: tambahkan `"use client";` di baris paling atas komponen React Bits jika komponen tersebut menggunakan hooks, animasi browser, atau canvas/WebGL dan belum menyertakannya.

## Struktur Folder

```text
src/
├── app/                 # App Router pages, layout, global styles
├── components/
│   ├── motion/          # Wrapper Motion global (MotionProvider)
│   └── sections/        # Section landing page (Hero, Features, dll.)
└── lib/
    └── utils.ts         # Helper cn() (clsx + tailwind-merge)
```

## Scripts

- `npm run dev` — Jalankan development server
- `npm run build` — Build produksi
- `npm run start` — Jalankan hasil build produksi
- `npm run lint` — Cek ESLint

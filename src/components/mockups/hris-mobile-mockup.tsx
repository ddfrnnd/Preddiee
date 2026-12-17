"use client";

import { AnimatePresence, m } from "motion/react";
import type { WorkspaceModuleId } from "@/data/preddie";
import { cn } from "@/lib/utils";

interface HrisMobileMockupProps {
  activeModule?: WorkspaceModuleId | "ess-home";
  priority?: boolean;
  className?: string;
}

const MOBILE_SCREEN_BY_MODULE: Record<
  WorkspaceModuleId | "ess-home",
  {
    src: string;
    alt: string;
  }
> = {
  "ess-home": {
    src: "/mockups/mobile-home.webp",
    alt: "Tampilan asli Beranda Portal Karyawan Preddiee dengan kartu absen masuk, layanan cuti, lembur, slip gaji, dan tombol absen utama",
  },
  absensi: {
    src: "/mockups/mobile-attendance.webp",
    alt: "Tampilan asli halaman Absen Harian Portal Karyawan Preddiee dengan kamera selfie langsung dan verifikasi lokasi GPS",
  },
  prediksi: {
    src: "/mockups/mobile-history.webp",
    alt: "Tampilan asli halaman Riwayat Absensi bulanan Portal Karyawan Preddiee dengan grafik mingguan dan daftar kehadiran harian",
  },
  payroll: {
    src: "/mockups/mobile-announcements.webp",
    alt: "Tampilan asli halaman Pengumuman dan informasi karyawan di Portal Karyawan Preddiee",
  },
  approval: {
    src: "/mockups/mobile-requests.webp",
    alt: "Tampilan asli halaman Pengajuan Cuti, Lembur, dan Koreksi Absen di Portal Karyawan Preddiee",
  },
};

export function HrisMobileMockup({
  activeModule = "ess-home",
  priority = false,
  className,
}: HrisMobileMockupProps) {
  const screen = MOBILE_SCREEN_BY_MODULE[activeModule];

  return (
    <div
      className={cn(
        "relative mx-auto w-[228px] rounded-[34px] bg-[#0B162C] p-[8px] text-left shadow-[0_2px_8px_rgba(11,22,44,0.22),0_28px_64px_-16px_rgba(11,22,44,0.45)] ring-1 ring-white/18 sm:w-[244px]",
        className
      )}
    >
      {/* Realistic Inner Phone Screen (Status Bar + Real 390x844 Screenshot) */}
      <div className="flex flex-col overflow-hidden rounded-[26px] bg-white">
        <div
          aria-hidden="true"
          className="flex items-center justify-between bg-white px-4 pb-1.5 pt-2 text-[9.5px] font-semibold text-foreground tabular-nums"
        >
          <span>08:02</span>
          <span className="h-[15px] w-[62px] rounded-full bg-[#0B1226]" />
          <span>5G</span>
        </div>

        <div className="relative aspect-[390/844] w-full overflow-hidden bg-[#F8FAFC]">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={screen.src}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { duration: 0.14, ease: [0.23, 1, 0.32, 1] },
              }}
              exit={{
                opacity: 0,
                scale: 0.99,
                transition: { duration: 0.11, ease: [0.4, 0, 1, 1] },
              }}
              className="relative h-full w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- Serves lossless 2x WebP mobile screenshot without lossy recompression */}
              <img
                src={screen.src}
                alt={screen.alt}
                width={488}
                height={1055}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

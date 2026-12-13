"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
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
    src: "/mockups/mobile-home.png",
    alt: "Tampilan asli Beranda Portal Karyawan Preddiee dengan kartu absen masuk, layanan cuti, lembur, slip gaji, dan tombol absen utama",
  },
  absensi: {
    src: "/mockups/mobile-attendance.png",
    alt: "Tampilan asli halaman Absen Harian Portal Karyawan Preddiee dengan kamera selfie langsung dan verifikasi lokasi GPS",
  },
  prediksi: {
    src: "/mockups/mobile-history.png",
    alt: "Tampilan asli halaman Riwayat Absensi bulanan Portal Karyawan Preddiee dengan grafik mingguan dan daftar kehadiran harian",
  },
  payroll: {
    src: "/mockups/mobile-announcements.png",
    alt: "Tampilan asli halaman Pengumuman dan informasi karyawan di Portal Karyawan Preddiee",
  },
  approval: {
    src: "/mockups/mobile-requests.png",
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
        "relative mx-auto w-[238px] rounded-[40px] bg-[#0C1740] p-[9px] text-left shadow-[0_32px_70px_-16px_rgba(22,36,86,0.38)] ring-1 ring-white/25 sm:w-[248px]",
        className
      )}
    >
      {/* Realistic Inner Phone Screen (Status Bar + Real 390x844 Screenshot) */}
      <div className="flex flex-col overflow-hidden rounded-[31px] bg-white">
        <div
          aria-hidden="true"
          className="flex items-center justify-between bg-white px-4 pb-1.5 pt-2 text-[9.5px] font-semibold text-foreground tabular-nums"
        >
          <span>08:02</span>
          <span className="h-[15px] w-[62px] rounded-full bg-[#0B1226]" />
          <span>5G</span>
        </div>

        <div className="relative aspect-[390/844] w-full overflow-hidden bg-[#F8FAFC]">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen.src}
              initial={{ opacity: 0, scale: 0.985, filter: "blur(3px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.99, filter: "blur(3px)" }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="relative h-full w-full"
            >
              <Image
                src={screen.src}
                alt={screen.alt}
                fill
                unoptimized
                priority={priority}
                sizes="260px"
                className="object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { WorkspaceModuleId } from "@/data/preddie";
import { cn } from "@/lib/utils";

interface HrisDashboardMockupProps {
  activeModule?: WorkspaceModuleId | "overview";
  compact?: boolean;
  priority?: boolean;
  tone?: "light" | "dark";
  className?: string;
}

const SCREEN_BY_MODULE: Record<
  WorkspaceModuleId | "overview",
  {
    src: string;
    alt: string;
  }
> = {
  overview: {
    src: "/mockups/web-dashboard.webp",
    alt: "Tampilan asli Dashboard Portal Admin HR Preddiee dengan 534 karyawan aktif, ringkasan penggajian, tren kehadiran 30 hari, dan komposisi kehadiran hari ini",
  },
  absensi: {
    src: "/mockups/web-shifts.webp",
    alt: "Tampilan asli halaman Jadwal Shift dan pengaturan absensi Portal Admin HR Preddiee",
  },
  prediksi: {
    src: "/mockups/web-predictions.webp",
    alt: "Tampilan asli halaman Prediksi Ketidakhadiran Portal Admin HR Preddiee dengan peta risiko departemen dan daftar karyawan",
  },
  payroll: {
    src: "/mockups/web-payroll.webp",
    alt: "Tampilan asli halaman Penggajian Portal Admin HR Preddiee dengan ringkasan gaji bersih, bruto, potongan BPJS dan pajak, serta ekspor bank",
  },
  approval: {
    src: "/mockups/web-employees.webp",
    alt: "Tampilan asli halaman Data Karyawan Portal Admin HR Preddiee dengan daftar 1.080 karyawan, status kontrak PKWT, dan shift",
  },
};

export function HrisDashboardMockup({
  activeModule = "overview",
  compact = false,
  priority = false,
  tone = "light",
  className,
}: HrisDashboardMockupProps) {
  const screen = SCREEN_BY_MODULE[activeModule];

  return (
    <div
      className={cn(
        "w-full overflow-hidden bg-white text-left",
        compact ? "rounded-[8px]" : "rounded-[10px]",
        tone === "dark"
          ? "shadow-[0_2px_8px_rgba(0,0,0,0.28),0_32px_72px_-16px_rgba(0,0,0,0.52)] ring-1 ring-white/15"
          : "shadow-[0_1px_3px_rgba(11,22,44,0.06),0_28px_64px_-20px_rgba(11,22,44,0.2)] ring-1 ring-brand/[0.11]",
        className
      )}
    >
      {/* Real High-DPI Product Screenshot Stage */}
      <div className="relative aspect-[1561/999] w-full overflow-hidden bg-[#F8FAFC]">
        <AnimatePresence mode="wait">
          <motion.div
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
            <Image
              src={screen.src}
              alt={screen.alt}
              fill
              unoptimized
              priority={priority}
              sizes={
                compact
                  ? "(max-width: 1024px) 100vw, 580px"
                  : "(max-width: 1024px) 100vw, 760px"
              }
              className="object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

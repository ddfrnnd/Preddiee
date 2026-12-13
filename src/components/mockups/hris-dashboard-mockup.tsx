"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import type { WorkspaceModuleId } from "@/data/preddie";
import { cn } from "@/lib/utils";

interface HrisDashboardMockupProps {
  activeModule?: WorkspaceModuleId | "overview";
  compact?: boolean;
  priority?: boolean;
  className?: string;
}

const SCREEN_BY_MODULE: Record<
  WorkspaceModuleId | "overview",
  {
    src: string;
    alt: string;
    url: string;
    badge: string;
  }
> = {
  overview: {
    src: "/mockups/web-dashboard.png",
    alt: "Tampilan asli Dashboard Portal Admin HR Preddiee dengan 534 karyawan aktif, tren kehadiran, dan antrean persetujuan HR",
    url: "hris.preddiee.id",
    badge: "Dashboard HR",
  },
  absensi: {
    src: "/mockups/web-shifts.png",
    alt: "Tampilan asli halaman Jadwal Shift dan pengaturan absensi Portal Admin HR Preddiee",
    url: "hris.preddiee.id/attendance",
    badge: "Absensi & shift",
  },
  prediksi: {
    src: "/mockups/web-predictions.png",
    alt: "Tampilan asli halaman Prediksi Ketidakhadiran Portal Admin HR Preddiee dengan peta risiko departemen dan daftar karyawan",
    url: "hris.preddiee.id/predictions",
    badge: "Prediksi AI",
  },
  payroll: {
    src: "/mockups/web-payroll.png",
    alt: "Tampilan asli halaman Penggajian Portal Admin HR Preddiee dengan ringkasan gaji bersih, bruto, potongan BPJS dan pajak, serta ekspor bank",
    url: "hris.preddiee.id/payroll",
    badge: "Penggajian",
  },
  approval: {
    src: "/mockups/web-employees.png",
    alt: "Tampilan asli halaman Data Karyawan Portal Admin HR Preddiee dengan daftar 1.080 karyawan, status kontrak PKWT, dan shift",
    url: "hris.preddiee.id/employees",
    badge: "Data & kontrak",
  },
};

export function HrisDashboardMockup({
  activeModule = "overview",
  compact = false,
  priority = false,
  className,
}: HrisDashboardMockupProps) {
  const screen = SCREEN_BY_MODULE[activeModule];

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-[22px] bg-white text-left shadow-[0_30px_72px_-18px_rgba(22,36,86,0.24),0_6px_20px_-6px_rgba(22,36,86,0.08)] ring-1 ring-brand/12",
        className
      )}
    >
      {/* Sleek Browser Chrome */}
      <div
        className={cn(
          "flex items-center justify-between border-b border-brand/[0.08] bg-[#F7F8FB]",
          compact ? "px-3.5 py-2" : "px-4 py-2.5"
        )}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-brand/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand/10" />
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-0.5 text-[11px] font-medium text-ink-secondary ring-1 ring-brand/[0.08]">
          <ShieldCheck className="h-3 w-3 shrink-0 text-brand" />
          <span className="font-mono text-[10.5px]">{screen.url}</span>
        </div>

        <div className="hidden items-center gap-1.5 sm:flex">
          <span className="h-2 w-2 rounded-full bg-[#0f8a62]" />
          <span className="text-[10.5px] font-medium text-ink-secondary">
            {screen.badge}
          </span>
        </div>
      </div>

      {/* Real High-DPI Product Screenshot Stage (1280x800 / 16:10 ratio) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC]">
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

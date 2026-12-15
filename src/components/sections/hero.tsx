"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { HrisDashboardMockup } from "@/components/mockups/hris-dashboard-mockup";
import { HrisMobileMockup } from "@/components/mockups/hris-mobile-mockup";
import { ActionButton } from "@/components/ui/action-button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Dark Institutional Architectural Backdrop (Top ~78% of Hero so product stage bridges onto pure white) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[78%] min-h-[620px] overflow-hidden bg-[#0B162C] sm:h-[80%] lg:h-[78%]"
      >
        <Image
          src="/images/hero-architecture.jpg"
          alt=""
          fill
          unoptimized
          priority
          className="object-cover object-center opacity-55 select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,22,44,0.68) 0%, rgba(11,22,44,0.48) 42%, rgba(11,22,44,0.78) 84%, rgba(11,22,44,0.96) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-20">
        {/* Monetrax Asymmetric Split Header: Left Large Regular-Weight Display H1, Right Subcopy + Dual Architectural CTAs */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:gap-12">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="text-balance text-[2.4rem] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[3.4rem] lg:text-[4.25rem]"
          >
            HRIS lengkap dengan prediksi AI, bisa custom.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: 0.06,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="flex flex-col items-start lg:pb-1.5"
          >
            <p className="max-w-[440px] text-pretty text-[15.5px] leading-[1.6] text-[#C8D4E8] sm:text-[16px]">
              Kelola absensi, jadwal shift, cuti, lembur, dan payroll PPh 21
              TER serta BPJS dalam satu sistem. Dilengkapi prediksi
              ketidakhadiran AI dan fleksibel disesuaikan dengan aturan
              perusahaan Anda.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ActionButton href="#kontak-demo" variant="light" icon="plus">
                Jadwalkan demo
              </ActionButton>
              <ActionButton href="#workspace" variant="ghost-dark" icon="arrow">
                Lihat tampilan aplikasi
              </ActionButton>
            </div>
          </motion.div>
        </div>

        {/* Hero Product Stage: Non-overlapping Side-by-Side Web Dashboard + Mobile Portal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.34,
            delay: 0.12,
            ease: [0.23, 1, 0.32, 1],
          }}
          className="mt-12 grid grid-cols-1 items-end gap-8 sm:mt-14 lg:grid-cols-[1fr_244px] lg:gap-6"
        >
          <HrisDashboardMockup activeModule="overview" priority tone="dark" />

          <div className="flex justify-center lg:justify-end">
            <HrisMobileMockup activeModule="ess-home" priority />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { HrisDashboardMockup } from "@/components/mockups/hris-dashboard-mockup";
import { HrisMobileMockup } from "@/components/mockups/hris-mobile-mockup";
import { EASE_EDITORIAL } from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });

  const backdropY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [0, 88]
  );
  const backdropScale = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [1.02, 1.1]
  );
  const dashboardY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [0, -18]
  );
  const mobileY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [0, -54]
  );

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden bg-white"
    >
      {/* Dark Institutional Architectural Backdrop (Top ~78% of Hero so product stage bridges onto pure white) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[78%] min-h-[620px] overflow-hidden bg-[#0B162C] sm:h-[80%] lg:h-[78%]"
      >
        <motion.div
          style={{ y: backdropY, scale: backdropScale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/hero-architecture.jpg"
            alt=""
            fill
            unoptimized
            priority
            className="object-cover object-center opacity-55 select-none"
          />
        </motion.div>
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
            initial={
              prefersReduced
                ? false
                : { opacity: 0, y: 28, clipPath: "inset(-10% -4% 100% -4%)" }
            }
            animate={{
              opacity: 1,
              y: 0,
              clipPath: "inset(-10% -4% -18% -4%)",
            }}
            transition={{ duration: 0.68, ease: EASE_EDITORIAL }}
            className="text-balance text-[2.4rem] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[3.4rem] lg:text-[4.25rem]"
          >
            HRIS lengkap dengan prediksi AI, bisa custom.
          </motion.h1>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.64,
              delay: 0.12,
              ease: EASE_EDITORIAL,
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

        {/* Hero Product Stage: Non-overlapping Side-by-Side Web Dashboard + Mobile Portal with Differential Scroll Depth */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 38, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.78,
            delay: 0.2,
            ease: EASE_EDITORIAL,
          }}
          className="mt-12 grid grid-cols-1 items-end gap-8 sm:mt-14 lg:grid-cols-[1fr_244px] lg:gap-6"
        >
          <motion.div
            style={{ y: dashboardY }}
            className="will-change-transform"
          >
            <HrisDashboardMockup activeModule="overview" priority tone="dark" />
          </motion.div>

          <motion.div
            style={{ y: mobileY }}
            className="flex justify-center will-change-transform lg:justify-end"
          >
            <HrisMobileMockup activeModule="ess-home" priority />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

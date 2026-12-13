"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Activity, ArrowUpRight, CheckCircle2, Play } from "lucide-react";
import BlurText from "@/components/BlurText";
import Magnet from "@/components/Magnet";
import { HrisDashboardMockup } from "@/components/mockups/hris-dashboard-mockup";
import { HrisMobileMockup } from "@/components/mockups/hris-mobile-mockup";
import { AnimatedSkyBackdrop } from "@/components/visuals/animated-sky-backdrop";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  const skyY = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReduced ? 0 : 120]
  );
  const dashboardY = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReduced ? 0 : -44]
  );
  const phoneY = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReduced ? 0 : -130]
  );
  const floatCardY = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReduced ? 0 : -110]
  );
  const floatCardX = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReduced ? 0 : -32]
  );
  const floatCardRotate = useTransform(
    smoothProgress,
    [0, 1],
    [-4, prefersReduced ? -4 : -12]
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Animated Ambient Sky-Cloud Backdrop (2-layer volumetric wind drift + scroll parallax) */}
      <motion.div
        style={{ y: skyY }}
        className="pointer-events-none absolute inset-x-0 -top-6 z-0 h-[780px] sm:h-[880px]"
      >
        <AnimatedSkyBackdrop variant="hero" priority />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6">
        {/* Centered Headline, Subcopy, Dual Pill CTAs */}
        <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <h1 className="w-full text-balance text-[2.35rem] leading-[1.08] font-medium tracking-[-0.035em] text-foreground sm:text-[3.35rem] lg:text-[4rem]">
            <BlurText
              text="HRIS lengkap dengan prediksi AI, bisa custom."
              delay={55}
              stepDuration={0.32}
              blur={8}
              distance={22}
              animateBy="words"
              direction="bottom"
              trigger="load"
              className="justify-center"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: 0.18,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="mt-5 max-w-[630px] text-pretty text-[15.5px] leading-[1.6] text-[#1D2847]/85 sm:text-[17px]"
          >
            Kelola absensi, shift, cuti, lembur, dan payroll PPh 21 &amp; BPJS
            dalam satu aplikasi. Dilengkapi prediksi ketidakhadiran berbasis AI
            dan fleksibel disesuaikan dengan aturan perusahaan Anda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: 0.28,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Magnet padding={48} magnetStrength={4} maxOffset={8}>
              <a
                href="#kontak-demo"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-[14.5px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(22,36,86,0.55)] transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.97]"
              >
                <span>Jadwalkan demo</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </Magnet>

            <a
              href="#workspace"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-[14.5px] font-medium text-foreground shadow-[0_12px_28px_-12px_rgba(22,36,86,0.2)] transition-[background-color,transform] duration-150 hover:bg-white/92 active:scale-[0.97]"
            >
              <Play
                className="h-3.5 w-3.5 fill-brand text-brand"
                strokeWidth={2}
              />
              <span>Lihat tampilan aplikasi</span>
            </a>
          </motion.div>
        </div>

        {/* Hero Visual Composition: Floating Card + Real Web Dashboard + Real Mobile App with Layered Parallax */}
        <motion.div
          initial={{ opacity: 0, y: 56, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 84,
            damping: 18,
            delay: 0.28,
          }}
          className="relative mx-auto mt-14 max-w-[1200px] sm:mt-16"
        >
          {/* Floating Left Tilted Card cleanly over open sky */}
          <motion.div
            style={{
              y: floatCardY,
              x: floatCardX,
              rotate: floatCardRotate,
            }}
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 18,
              delay: 0.44,
            }}
            className="pointer-events-none absolute left-0 top-14 z-20 hidden w-[188px] rounded-2xl bg-white/95 p-4 text-left shadow-[0_22px_48px_-16px_rgba(22,36,86,0.22)] backdrop-blur-md will-change-transform xl:block"
          >
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Activity className="h-4 w-4" strokeWidth={1.85} />
            </div>
            <p className="mt-2.5 text-[13px] font-semibold tracking-[-0.02em] text-foreground">
              Prediksi absensi AI
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-secondary">
              Deteksi risiko absen 7 hari ke depan lengkap dengan penyebabnya.
            </p>
          </motion.div>

          {/* Main Stage: Real Desktop Portal Admin HR + Real Mobile Portal Karyawan */}
          <div className="relative mx-auto lg:pr-[272px] xl:pl-[206px]">
            <motion.div
              style={{ y: dashboardY }}
              className="mx-auto max-w-[718px] lg:mx-0"
            >
              <HrisDashboardMockup activeModule="overview" priority />
            </motion.div>

            <motion.div
              style={{ y: phoneY }}
              className="mt-8 flex justify-center lg:absolute lg:right-0 lg:bottom-[-24px] lg:mt-0 lg:z-20"
            >
              <div className="relative">
                <div className="pointer-events-none absolute -top-9 right-1 hidden items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-medium text-foreground shadow-[0_12px_28px_-8px_rgba(22,36,86,0.22)] lg:inline-flex">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0f8a62]" />
                  <span>Portal Admin HR &amp; Portal Karyawan</span>
                </div>
                <HrisMobileMockup activeModule="ess-home" priority />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

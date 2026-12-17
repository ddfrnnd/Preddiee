"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  m,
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
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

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
        <m.div
          style={
            isDesktop && !prefersReduced
              ? { y: backdropY, scale: backdropScale }
              : undefined
          }
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/hero-architecture.jpg"
            alt=""
            fill
            quality={75}
            fetchPriority="low"
            sizes="(max-width: 768px) 100vw, 1440px"
            className="object-cover object-center opacity-55 select-none"
          />
        </m.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,22,44,0.68) 0%, rgba(11,22,44,0.48) 42%, rgba(11,22,44,0.78) 84%, rgba(11,22,44,0.96) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-28 pb-16 sm:px-6 sm:pt-36 sm:pb-20">
        {/* Monetrax Asymmetric Split Header: Immediate SSR paint (no opacity:0 LCP delay) */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:gap-12">
          <h1 className="hero-enter text-balance text-[2.4rem] leading-[1.05] font-normal tracking-[-0.035em] text-white sm:text-[3.4rem] lg:text-[4.25rem]">
            HRIS lengkap dengan prediksi AI, bisa custom.
          </h1>

          <div className="hero-enter hero-enter-delay-1 flex flex-col items-start lg:pb-1.5">
            <p className="max-w-[440px] text-pretty text-[15.5px] leading-[1.6] text-[#C8D4E8] sm:text-[16px]">
              Kelola absensi, jadwal shift, cuti, lembur, dan payroll PPh 21
              TER serta BPJS dalam satu sistem. Dilengkapi prediksi
              ketidakhadiran AI dan fleksibel disesuaikan dengan aturan
              perusahaan Anda.
            </p>

            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <ActionButton
                href="#kontak-demo"
                variant="light"
                icon="plus"
                className="w-full sm:w-auto"
              >
                Jadwalkan demo
              </ActionButton>
              <ActionButton
                href="#workspace"
                variant="ghost-dark"
                icon="arrow"
                className="w-full sm:w-auto"
              >
                Lihat tampilan aplikasi
              </ActionButton>
            </div>
          </div>
        </div>

        {/* Hero Product Stage: Dashboard paints immediately as LCP; Mobile Portal reveals on scroll when below the fold */}
        <div className="mt-10 grid grid-cols-1 items-end gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-[1fr_244px] lg:gap-6">
          <m.div
            style={isDesktop && !prefersReduced ? { y: dashboardY } : undefined}
            className="hero-enter hero-enter-delay-2 will-change-transform"
          >
            <HrisDashboardMockup activeModule="overview" priority tone="dark" />
          </m.div>

          <m.div
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.96 }
            }
            whileInView={
              prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            viewport={{ once: true, amount: "some", margin: "0px 0px -48px 0px" }}
            transition={{
              duration: prefersReduced ? 0.35 : 0.7,
              delay: !prefersReduced && isDesktop ? 0.2 : 0,
              ease: EASE_EDITORIAL,
            }}
            style={isDesktop && !prefersReduced ? { y: mobileY } : undefined}
            className="flex justify-center will-change-transform lg:justify-end"
          >
            <HrisMobileMockup activeModule="ess-home" />
          </m.div>
        </div>
      </div>
    </section>
  );
}

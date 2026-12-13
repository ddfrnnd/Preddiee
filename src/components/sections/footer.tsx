"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { PreddieLogo } from "@/components/brand/preddie-logo";
import { StaggerGroup, StaggerItem } from "@/components/motion/scroll-reveal";
import { FOOTER_LINKS } from "@/data/preddie";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  const wordmarkY = useTransform(
    smoothProgress,
    [0.15, 1],
    prefersReduced ? [0, 0] : [120, 0]
  );
  const wordmarkScale = useTransform(
    smoothProgress,
    [0.15, 1],
    prefersReduced ? [1, 1] : [0.85, 1]
  );
  const wordmarkOpacity = useTransform(
    smoothProgress,
    [0.15, 0.85],
    prefersReduced ? [1, 1] : [0.15, 1]
  );

  return (
    <footer ref={footerRef} className="bg-background pt-16 pb-10">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <StaggerGroup
          stagger={0.07}
          className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]"
        >
          <StaggerItem>
            <PreddieLogo size="md" />
            <p className="mt-4 max-w-[300px] text-[14px] leading-[1.6] text-ink-secondary">
              Software HRIS Indonesia untuk absensi, shift, cuti, dan payroll,
              dilengkapi prediksi ketidakhadiran AI dan fleksibel disesuaikan
              dengan kebutuhan perusahaan Anda.
            </p>
          </StaggerItem>

          <StaggerItem>
            <h3 className="text-[14px] font-semibold text-foreground">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.platform.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-ink-secondary transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h3 className="text-[14px] font-semibold text-foreground">Modul</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.modul.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-ink-secondary transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h3 className="text-[14px] font-semibold text-foreground">
              Informasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.informasi.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-ink-secondary transition-colors hover:text-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </StaggerGroup>

        {/* Zentivo Signature Giant Bottom-Fading Brand Wordmark */}
        <div
          aria-hidden="true"
          className="mt-14 select-none overflow-hidden text-center"
        >
          <motion.p
            style={{
              y: wordmarkY,
              scale: wordmarkScale,
              opacity: wordmarkOpacity,
              WebkitMaskImage:
                "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 56%, rgba(0,0,0,0) 96%)",
              maskImage:
                "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 56%, rgba(0,0,0,0) 96%)",
            }}
            className="text-[clamp(4.2rem,16vw,13.2rem)] leading-[0.86] font-bold tracking-[-0.055em] text-brand will-change-transform"
          >
            Preddiee
          </motion.p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-brand/10 pt-6 text-[13px] text-ink-muted sm:flex-row">
          <p>© 2026 Preddiee. Semua hak dilindungi.</p>
          <p>HRIS Lengkap · Prediksi Kehadiran AI · Bisa Custom</p>
        </div>
      </div>
    </footer>
  );
}

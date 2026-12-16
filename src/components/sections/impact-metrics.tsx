"use client";

import { motion, useReducedMotion } from "motion/react";
import CountUp from "@/components/CountUp";
import {
  EASE_EDITORIAL,
  ScrollLine,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { AI_HIGHLIGHT_METRICS, TOP_RISK_FACTORS } from "@/data/preddie";
import { cn } from "@/lib/utils";

const PRIORITY_TIERS = [
  {
    level: "Risiko rendah",
    dotClass: "bg-[#4CD49A]",
    action: "Kehadiran stabil, cukup pantau berkala di dashboard.",
  },
  {
    level: "Risiko sedang",
    dotClass: "bg-[#E5B55A]",
    action: "Perlu koordinasi awal oleh supervisor departemen terkait.",
  },
  {
    level: "Risiko tinggi",
    dotClass: "bg-[#DF5C72]",
    action: "Siapkan karyawan pengganti shift sebelum hari H.",
  },
] as const;

export function ImpactMetrics() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="evaluasi-ai"
      className="scroll-mt-[72px] bg-[#0B162C] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-white sm:text-[2.75rem] lg:text-[3rem]">
              Prediksi ketidakhadiran AI agar shift tidak mendadak kosong.
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="rise" delay={0.1}>
            <p className="max-w-[440px] text-pretty text-[15.5px] leading-[1.6] text-[#B5C2D9]">
              Selain fitur HRIS harian, Preddiee membaca pola riwayat kehadiran
              dan memberi peringatan dini karyawan berisiko tidak hadir, lengkap
              dengan faktor pemicunya.
            </p>
          </ScrollReveal>
        </div>

        {/* Hairline-Divided Architectural KPI Strip (Matches FeatureBento Grammar) */}
        <div className="mt-14">
          <ScrollLine className="bg-white/[0.14]" />
          <StaggerGroup
            stagger={0.09}
            delayChildren={0.05}
            columns={3}
            className="grid grid-cols-1 md:grid-cols-3"
          >
            {AI_HIGHLIGHT_METRICS.map((metric, idx) => (
              <StaggerItem key={metric.label} y={32} scale={1}>
                <div
                  className={cn(
                    "flex h-full flex-col justify-between border-white/[0.1] py-8 md:py-10",
                    idx > 0 && "border-t md:border-t-0 md:border-l",
                    idx === 0 && "md:pr-8",
                    idx === 1 && "md:px-8",
                    idx === 2 && "md:pl-8"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-medium text-[#B5C2D9]">
                      {metric.label}
                    </span>
                    <span className="font-mono text-[11.5px] text-[#7F92B3] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-8">
                    <div className="font-mono text-[2.75rem] leading-none font-normal tracking-[-0.035em] text-white tabular-nums sm:text-[3.35rem]">
                      <CountUp
                        from={0}
                        to={metric.value}
                        duration={1.3}
                        separator={metric.separator}
                        suffix={metric.suffix}
                        easing="expo"
                      />
                    </div>
                    <p className="mt-3.5 text-[14px] leading-[1.6] text-[#9FB0CC]">
                      {metric.caption}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <ScrollLine className="bg-white/[0.14]" delay={0.1} />
        </div>

        {/* Bottom Architectural 2-Column Split Ledger (No Nested Boxes / No Traffic-Light Alerts) */}
        <div className="grid grid-cols-1 border-b border-white/[0.12] lg:grid-cols-[1.18fr_0.82fr]">
          {/* Left Ledger: 5 Risk Indicators */}
          <ScrollReveal
            variant="rise"
            delay={0.06}
            className="py-10 lg:border-r lg:border-white/[0.12] lg:py-12 lg:pr-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[18px] font-normal tracking-[-0.02em] text-white">
                5 indikator utama yang dibaca model AI
              </h3>
              <span className="shrink-0 font-mono text-[11px] tracking-[0.04em] text-[#7F92B3] uppercase">
                Urutan pengaruh
              </span>
            </div>

            <div className="mt-7 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {TOP_RISK_FACTORS.map((item, idx) => (
                <div key={item.id} className="py-4">
                  <div className="flex items-baseline justify-between gap-4 text-[14px]">
                    <span className="flex items-baseline gap-3 text-[#E2E9F5]">
                      <span className="font-mono text-[11px] text-[#7F92B3] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11.5px] text-[#8DA2C6]">
                      {item.strength}
                    </span>
                  </div>
                  <div className="mt-2.5 ml-7 h-[2px] w-[calc(100%-1.75rem)] overflow-hidden bg-white/[0.08]">
                    <motion.div
                      className="h-full origin-left bg-[#8DA2C6] will-change-transform"
                      style={{ width: `${item.pct}%` }}
                      initial={prefersReduced ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{
                        once: true,
                        amount: "some",
                        margin: "0px 0px -80px 0px",
                      }}
                      transition={{
                        duration: 0.72,
                        delay: 0.08 + idx * 0.07,
                        ease: EASE_EDITORIAL,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Ledger: 3 Priority Tiers */}
          <ScrollReveal
            variant="rise"
            delay={0.12}
            className="flex flex-col justify-between border-t border-white/[0.12] py-10 lg:border-t-0 lg:py-12 lg:pl-10"
          >
            <div>
              <h3 className="text-[18px] font-normal tracking-[-0.02em] text-white">
                3 tingkat prioritas tindak lanjut
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#9FB0CC]">
                Setiap peringatan langsung menampilkan faktor pemicunya agar HR
                dan kepala departemen tahu langkah yang tepat.
              </p>
            </div>

            <div className="mt-7 divide-y divide-white/[0.1] border-t border-white/[0.1]">
              {PRIORITY_TIERS.map((tier) => (
                <div key={tier.level} className="py-5 first:pt-5 last:pb-0">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full",
                        tier.dotClass
                      )}
                    />
                    <span className="font-mono text-[11.5px] font-medium tracking-[0.05em] text-white uppercase">
                      {tier.level}
                    </span>
                  </div>
                  <p className="mt-2 pl-[18px] text-[14px] leading-[1.6] text-[#B5C2D9]">
                    {tier.action}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

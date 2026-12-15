"use client";

import { motion, useReducedMotion } from "motion/react";
import { Activity, Database, Users } from "lucide-react";
import CountUp from "@/components/CountUp";
import {
  EASE_EDITORIAL,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { AI_HIGHLIGHT_METRICS, TOP_RISK_FACTORS } from "@/data/preddie";

const ICON_MAP = {
  database: Database,
  users: Users,
  activity: Activity,
};

export function ImpactMetrics() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="evaluasi-ai"
      className="scroll-mt-[72px] bg-[#0B162C] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Asymmetric Dark Band Header */}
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

        {/* 3 Dark Architectural KPI Panels */}
        <StaggerGroup
          stagger={0.1}
          delayChildren={0.06}
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {AI_HIGHLIGHT_METRICS.map((metric) => {
            const Icon = ICON_MAP[metric.icon];
            return (
              <StaggerItem key={metric.label} y={36} scale={0.96}>
                <div className="flex h-full flex-col justify-between rounded-[8px] border border-[#8DA2C6]/16 bg-[#11203B] p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-[#B5C2D9]">
                      {metric.label}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[5px] border border-white/10 bg-white/[0.05] text-[#8DA2C6]">
                      <Icon className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                  </div>

                  <div className="mt-8">
                    <div className="font-mono text-[2.5rem] leading-none font-normal tracking-[-0.03em] text-white tabular-nums sm:text-[3rem]">
                      <CountUp
                        from={0}
                        to={metric.value}
                        duration={1.3}
                        separator={metric.separator}
                        suffix={metric.suffix}
                        easing="expo"
                      />
                    </div>
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#9FB0CC]">
                      {metric.caption}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Bottom 2-Column Risk Factors & 3-Tier Action Matrix */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <ScrollReveal
            variant="slide-left"
            delay={0.06}
            className="rounded-[8px] border border-[#8DA2C6]/16 bg-[#11203B] p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[15.5px] font-medium tracking-[-0.015em] text-white">
                5 indikator utama yang dibaca model AI
              </h3>
              <span className="rounded-[4px] border border-[#8DA2C6]/25 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-[#B5C2D9]">
                Urutan pengaruh
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {TOP_RISK_FACTORS.map((item, idx) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="text-[#E2E9F5]">{item.label}</span>
                    <span className="shrink-0 font-mono text-[11.5px] text-[#8DA2C6]">
                      {item.strength}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-[2px] bg-white/[0.08]">
                    <motion.div
                      className="h-full origin-left rounded-[2px] bg-[#8DA2C6] will-change-transform"
                      style={{ width: `${item.pct}%` }}
                      initial={prefersReduced ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{
                        once: true,
                        amount: "some",
                        margin: "0px 0px -80px 0px",
                      }}
                      transition={{
                        duration: 0.78,
                        delay: 0.1 + idx * 0.085,
                        ease: EASE_EDITORIAL,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal
            variant="slide-right"
            delay={0.12}
            className="flex flex-col justify-between rounded-[8px] border border-[#8DA2C6]/16 bg-[#11203B] p-6 sm:p-7"
          >
            <div>
              <h3 className="text-[15.5px] font-medium tracking-[-0.015em] text-white">
                3 tingkat prioritas untuk tindak lanjut cepat
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#9FB0CC]">
                Setiap peringatan langsung menampilkan faktor pemicunya sehingga
                HR dan kepala departemen tahu tindakan yang tepat.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-[6px] border border-[#2F7D5B]/35 bg-[#2F7D5B]/14 p-3.5">
                <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#7AD6AD] uppercase">
                  Risiko rendah
                </span>
                <p className="mt-1 text-[13px] text-[#DCE6F5]">
                  Kehadiran stabil, cukup pantau berkala di dashboard.
                </p>
              </div>
              <div className="rounded-[6px] border border-[#D49A35]/35 bg-[#D49A35]/12 p-3.5">
                <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#F2C777] uppercase">
                  Risiko sedang
                </span>
                <p className="mt-1 text-[13px] text-[#DCE6F5]">
                  Perlu koordinasi awal oleh supervisor departemen terkait.
                </p>
              </div>
              <div className="rounded-[6px] border border-[#DF5C72]/35 bg-[#DF5C72]/14 p-3.5">
                <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#F79AA9] uppercase">
                  Risiko tinggi
                </span>
                <p className="mt-1 text-[13px] text-[#DCE6F5]">
                  Siapkan karyawan pengganti shift sebelum hari H.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

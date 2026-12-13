"use client";

import { motion, useReducedMotion } from "motion/react";
import { Activity, Database, Users } from "lucide-react";
import CountUp from "@/components/CountUp";
import {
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
    <section id="evaluasi-ai" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Left Narrative + Plain-Language Top Risk Factors */}
          <div className="flex flex-col justify-between">
            <ScrollReveal variant="slide-left">
              <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.65rem]">
                Prediksi absensi AI agar shift tidak mendadak kosong
              </h2>
              <p className="mt-4 max-w-[460px] text-[15.5px] leading-[1.6] text-ink-secondary">
                Selain fitur HRIS harian, Preddiee membantu tim HR membaca pola
                kehadiran dan memberi peringatan dini untuk karyawan yang
                berisiko tidak hadir, lengkap dengan alasan utamanya.
              </p>
            </ScrollReveal>

            {/* Plain-Language Risk Drivers Card with Animated Bars */}
            <ScrollReveal
              variant="rise"
              delay={0.1}
              className="mt-8 rounded-[26px] bg-white p-6 shadow-[0_14px_34px_-24px_rgba(22,36,86,0.16)]"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-foreground">
                  5 indikator utama yang dibaca AI
                </h3>
                <span className="rounded-md bg-brand-tint px-2 py-0.5 text-[10.5px] font-semibold text-brand">
                  Urutan pengaruh
                </span>
              </div>
              <div className="mt-5 space-y-3.5">
                {TOP_RISK_FACTORS.map((item, idx) => (
                  <div key={item.id}>
                    <div className="flex items-center justify-between gap-2 text-[12.5px]">
                      <span className="font-medium text-foreground/90">
                        {item.label}
                      </span>
                      <span className="shrink-0 text-[11.5px] font-semibold text-brand">
                        {item.strength}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-brand-soft">
                      <motion.div
                        className="h-full origin-left rounded-full bg-brand will-change-transform"
                        style={{ width: `${item.pct}%` }}
                        initial={prefersReduced ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{
                          once: false,
                          amount: "some",
                          margin: "0px 0px -60px 0px",
                        }}
                        transition={{
                          duration: 0.95,
                          delay: 0.1 + idx * 0.11,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[11.5px] leading-relaxed text-ink-muted">
                Setiap peringatan langsung menampilkan faktor pemicunya sehingga
                tim HR dan kepala divisi tahu tindakan apa yang perlu diambil.
              </p>
            </ScrollReveal>
          </div>

          {/* Right AI Highlight Bento */}
          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {AI_HIGHLIGHT_METRICS.map((metric, idx) => {
              const Icon = ICON_MAP[metric.icon];
              const isWide = idx === 0;
              return (
                <StaggerItem
                  key={metric.label}
                  className={isWide ? "sm:col-span-2" : ""}
                >
                  <div className="flex h-full flex-col justify-between rounded-[26px] bg-white p-7 shadow-[0_14px_34px_-24px_rgba(22,36,86,0.16)]">
                    <div className="flex items-center gap-2 text-[13.5px] font-medium text-ink-secondary">
                      <Icon className="h-4 w-4 text-brand" strokeWidth={1.9} />
                      <span>{metric.label}</span>
                    </div>

                    <div className="mt-10">
                      <div className="text-[2.6rem] leading-none font-medium tracking-[-0.04em] text-foreground tabular-nums sm:text-[3.15rem]">
                        <CountUp
                          from={0}
                          to={metric.value}
                          duration={1.5}
                          separator={metric.separator}
                          suffix={metric.suffix}
                          easing="expo"
                        />
                      </div>
                      <p className="mt-2.5 max-w-[380px] text-[14px] leading-[1.55] text-ink-secondary">
                        {metric.caption}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}

            {/* 3-Tier Risk Legend Card */}
            <StaggerItem className="sm:col-span-2">
              <div className="rounded-[26px] bg-white p-6 shadow-[0_14px_34px_-24px_rgba(22,36,86,0.16)]">
                <p className="text-[13.5px] font-medium text-foreground">
                  3 tingkat risiko ketidakhadiran untuk tindak lanjut cepat
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl bg-[#d1fae5]/60 p-3">
                    <span className="text-[11px] font-semibold text-[#065f46]">
                      Risiko rendah
                    </span>
                    <p className="mt-1 text-[12px] text-[#065f46]/85">
                      Kehadiran stabil, pantau berkala
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#fef9c3]/80 p-3">
                    <span className="text-[11px] font-semibold text-[#854d0e]">
                      Risiko sedang
                    </span>
                    <p className="mt-1 text-[12px] text-[#854d0e]/85">
                      Perlu dicek oleh supervisor
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#ffe4e6]/75 p-3">
                    <span className="text-[11px] font-semibold text-[#9f1239]">
                      Risiko tinggi
                    </span>
                    <p className="mt-1 text-[12px] text-[#9f1239]/85">
                      Siapkan pengganti lebih awal
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

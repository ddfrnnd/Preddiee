"use client";

import {
  Check,
  Minus,
  Server,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import {
  HRIS_COMPARISON_ROWS,
  SECURITY_TRUST_PILLARS,
} from "@/data/preddie";

const TRUST_ICON_MAP = {
  shield: ShieldCheck,
  server: Server,
  sliders: SlidersHorizontal,
};

export function ComparisonTrust() {
  return (
    <section id="solusi" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <ScrollReveal
          variant="blur-rise"
          className="mx-auto max-w-[650px] text-center"
        >
          <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.75rem]">
            Kenapa memilih Preddiee dibanding HRIS biasa?
          </h2>
          <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
            Semua fitur HRIS operasional tetap lengkap, ditambah keunggulan
            prediksi ketidakhadiran AI, kebebasan kustomisasi, dan opsi server
            yang fleksibel.
          </p>
        </ScrollReveal>

        {/* Clean Comparison Matrix Card */}
        <ScrollReveal
          variant="scale"
          delay={0.06}
          className="mt-14 overflow-hidden rounded-[28px] bg-white shadow-[0_18px_46px_-26px_rgba(22,36,86,0.18)] ring-1 ring-brand/[0.08]"
        >
          {/* Desktop Table Header */}
          <div className="hidden grid-cols-[0.9fr_1fr_1.15fr] border-b border-brand/[0.08] md:grid">
            <div className="px-7 py-5 text-[13px] font-semibold tracking-[-0.01em] text-ink-muted">
              Kebutuhan HR
            </div>
            <div className="border-l border-brand/[0.08] px-7 py-5 text-[13px] font-semibold tracking-[-0.01em] text-ink-muted">
              HRIS pada umumnya
            </div>
            <div className="flex items-center justify-between border-l border-brand/[0.08] bg-brand px-7 py-5 text-[14px] font-semibold tracking-[-0.015em] text-white">
              <span>Preddiee HRIS</span>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white/95">
                AI + Bisa custom
              </span>
            </div>
          </div>

          {/* Comparison Rows */}
          <StaggerGroup
            stagger={0.07}
            className="divide-y divide-brand/[0.08]"
          >
            {HRIS_COMPARISON_ROWS.map((row) => (
              <StaggerItem key={row.aspect} y={32} className="h-auto">
                {/* Desktop Row */}
                <div className="hidden grid-cols-[0.9fr_1fr_1.15fr] md:grid">
                  <div className="flex items-center px-7 py-5 text-[14.5px] font-medium text-foreground">
                    {row.aspect}
                  </div>

                  <div className="flex items-start gap-2.5 border-l border-brand/[0.08] px-7 py-5 text-[14px] leading-[1.6] text-ink-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/[0.06] text-ink-muted"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                    <span>{row.standardHris}</span>
                  </div>

                  <div className="flex items-start gap-2.5 border-l border-brand/[0.08] bg-brand-soft/65 px-7 py-5 text-[14px] leading-[1.6] font-medium text-foreground">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d1fae5] text-[#065f46]"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{row.preddie}</span>
                  </div>
                </div>

                {/* Mobile Stacked Comparison Card */}
                <div className="space-y-3 p-5 md:hidden">
                  <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-foreground">
                    {row.aspect}
                  </h3>
                  <div className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-ink-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/[0.06] text-ink-muted"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                    <p>
                      <span className="font-medium text-ink-muted">
                        HRIS biasa:{" "}
                      </span>
                      {row.standardHris}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-2xl bg-brand-soft/80 p-3.5 text-[13.5px] leading-[1.55] font-medium text-foreground">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d1fae5] text-[#065f46]"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <p>
                      <span className="font-semibold text-brand">
                        Preddiee:{" "}
                      </span>
                      {row.preddie}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </ScrollReveal>

        {/* Security, Deployment Flexibility & Migration Trust Strip */}
        <StaggerGroup
          stagger={0.09}
          className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {SECURITY_TRUST_PILLARS.map((item) => {
            const Icon = TRUST_ICON_MAP[item.icon];
            return (
              <StaggerItem key={item.title}>
                <SpotlightCard
                  theme="light"
                  spotlightColor="#162456"
                  intensity={0.16}
                  borderGlow={0.35}
                  spotlightSize={230}
                  className="flex h-full flex-col justify-between !rounded-[24px] !p-6"
                  style={{
                    ["--spotlight-card-border" as string]:
                      "rgba(22, 36, 86, 0.08)",
                    ["--spotlight-card-shadow" as string]:
                      "0 12px 32px -22px rgba(22, 36, 86, 0.14)",
                  }}
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                  </div>
                  <div className="mt-6">
                    <h3 className="text-[17px] font-medium tracking-[-0.02em] text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

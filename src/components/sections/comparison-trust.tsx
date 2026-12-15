"use client";

import {
  Check,
  Minus,
  Server,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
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
    <section id="solusi" className="scroll-mt-[72px] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3rem]">
              Kenapa memilih Preddiee dibanding HRIS biasa?
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="rise" delay={0.1}>
            <p className="max-w-[440px] text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
              Semua fitur HRIS operasional tetap lengkap, ditambah keunggulan
              prediksi ketidakhadiran AI, kebebasan kustomisasi, dan opsi server
              yang fleksibel.
            </p>
          </ScrollReveal>
        </div>

        {/* Crisp Architectural Comparison Matrix */}
        <ScrollReveal
          variant="scale"
          delay={0.06}
          className="mt-12 overflow-hidden rounded-[8px] border border-brand/[0.12] bg-white"
        >
          {/* Desktop Table Header */}
          <div className="hidden grid-cols-[0.9fr_1fr_1.15fr] border-b border-brand/[0.12] md:grid">
            <div className="px-6 py-4 text-[12.5px] font-medium tracking-[0.04em] text-ink-muted uppercase">
              Kebutuhan HR
            </div>
            <div className="border-l border-brand/[0.12] px-6 py-4 text-[12.5px] font-medium tracking-[0.04em] text-ink-muted uppercase">
              HRIS pada umumnya
            </div>
            <div className="flex items-center justify-between border-l border-[#1E335A] bg-[#0B162C] px-6 py-4 text-[13.5px] font-medium text-white">
              <span>Preddiee HRIS</span>
              <span className="rounded-[4px] border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10.5px] text-[#DCE6F5]">
                AI + Custom
              </span>
            </div>
          </div>

          {/* Comparison Rows */}
          <StaggerGroup
            stagger={0.075}
            delayChildren={0.06}
            className="divide-y divide-brand/[0.11]"
          >
            {HRIS_COMPARISON_ROWS.map((row) => (
              <StaggerItem key={row.aspect} y={22} scale={1} className="h-auto">
                {/* Desktop Row */}
                <div className="hidden grid-cols-[0.9fr_1fr_1.15fr] md:grid">
                  <div className="flex items-center px-6 py-5 text-[14.5px] font-medium text-foreground">
                    {row.aspect}
                  </div>

                  <div className="flex items-start gap-2.5 border-l border-brand/[0.11] px-6 py-5 text-[14px] leading-[1.6] text-ink-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] bg-[#EEF2F8] text-ink-muted"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2.1} />
                    </span>
                    <span>{row.standardHris}</span>
                  </div>

                  <div className="flex items-start gap-2.5 border-l border-brand/[0.11] bg-[#F5F7FA] px-6 py-5 text-[14px] leading-[1.6] font-medium text-foreground">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#E6F4EE] text-[#2F7D5B]"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                    <span>{row.preddie}</span>
                  </div>
                </div>

                {/* Mobile Stacked Comparison Row */}
                <div className="space-y-3 p-5 md:hidden">
                  <h3 className="text-[15.5px] font-medium tracking-[-0.015em] text-foreground">
                    {row.aspect}
                  </h3>
                  <div className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-ink-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] bg-[#EEF2F8] text-ink-muted"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2.1} />
                    </span>
                    <p>
                      <span className="font-medium text-ink-muted">
                        HRIS biasa:{" "}
                      </span>
                      {row.standardHris}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-[6px] border border-brand/[0.12] bg-[#F5F7FA] p-3.5 text-[13.5px] leading-[1.55] font-medium text-foreground">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#E6F4EE] text-[#2F7D5B]"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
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
          stagger={0.095}
          delayChildren={0.06}
          className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3"
        >
          {SECURITY_TRUST_PILLARS.map((item) => {
            const Icon = TRUST_ICON_MAP[item.icon];
            return (
              <StaggerItem key={item.title} y={34} scale={0.96}>
                <div className="flex h-full flex-col justify-between rounded-[8px] border border-brand/[0.11] bg-[#F5F7FA] p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-brand/[0.12] bg-white text-brand">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </div>
                  <div className="mt-6">
                    <h3 className="text-[16.5px] font-medium tracking-[-0.015em] text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

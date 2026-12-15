"use client";

import { BrainCircuit, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import {
  ScrollLine,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import {
  BENTO_FEATURES_LEFT,
  BENTO_FEATURES_RIGHT,
  type BentoFeature,
} from "@/data/preddie";

const ICON_MAP = {
  smartphone: Smartphone,
  brain: BrainCircuit,
  wallet: Wallet,
  shield: ShieldCheck,
};

const ALL_FEATURES: BentoFeature[] = [
  ...BENTO_FEATURES_LEFT,
  ...BENTO_FEATURES_RIGHT,
];

export function FeatureBento() {
  return (
    <section id="fitur" className="scroll-mt-[72px] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Monetrax Asymmetric Editorial Split Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.25fr_0.9fr] lg:gap-12">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3rem]">
              Semua fitur HRIS penting, plus prediksi AI dan opsi custom.
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="rise" delay={0.1}>
            <p className="max-w-[440px] text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
              Mulai dari absensi harian, pengaturan shift, cuti, lembur, hingga
              perhitungan payroll terhubung otomatis dalam satu sistem yang
              mengikuti kebijakan perusahaan Anda.
            </p>
          </ScrollReveal>
        </div>

        {/* Architectural 4-Column Hairline-Divided Capability Strip */}
        <div className="mt-14">
          <ScrollLine className="bg-brand/[0.12]" />
          <StaggerGroup
            stagger={0.09}
            delayChildren={0.06}
            className="grid grid-cols-1 divide-y divide-brand/[0.11] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
          >
            {ALL_FEATURES.map((feature, index) => {
              const Icon = ICON_MAP[feature.icon];
              return (
                <StaggerItem key={feature.id} y={34} className="h-full">
                  <div
                    className={
                      index === 0
                        ? "flex h-full flex-col justify-between py-8 sm:pr-6 lg:pr-7"
                        : index === ALL_FEATURES.length - 1
                          ? "flex h-full flex-col justify-between py-8 sm:pl-6 lg:pl-7"
                          : "flex h-full flex-col justify-between py-8 sm:px-6 lg:px-7"
                    }
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-brand/[0.12] bg-[#F5F7FA] text-brand">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>

                    <div className="mt-10">
                      <h3 className="text-[18px] leading-[1.3] font-medium tracking-[-0.02em] text-foreground">
                        {feature.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-secondary">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
          <ScrollLine className="bg-brand/[0.12]" delay={0.14} />
        </div>
      </div>
    </section>
  );
}

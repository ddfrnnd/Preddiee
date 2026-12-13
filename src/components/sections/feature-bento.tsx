"use client";

import { BrainCircuit, ShieldCheck, Smartphone, Wallet } from "lucide-react";
import SpotlightCard from "@/components/SpotlightCard";
import { HrisMobileMockup } from "@/components/mockups/hris-mobile-mockup";
import {
  ScrollParallax,
  ScrollReveal,
} from "@/components/motion/scroll-reveal";
import { AnimatedSkyBackdrop } from "@/components/visuals/animated-sky-backdrop";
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

function FeatureCard({ feature }: { feature: BentoFeature }) {
  const Icon = ICON_MAP[feature.icon];
  return (
    <SpotlightCard
      theme="light"
      spotlightColor="#162456"
      intensity={0.22}
      borderGlow={0.45}
      spotlightSize={260}
      className="flex h-full flex-col justify-between !rounded-[26px] !p-7"
      style={{
        ["--spotlight-card-border" as string]: "rgba(22, 36, 86, 0.08)",
        ["--spotlight-card-shadow" as string]:
          "0 12px 34px -22px rgba(22, 36, 86, 0.14)",
      }}
    >
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </div>
      <div className="mt-12">
        <h3 className="text-[19px] font-medium tracking-[-0.025em] text-foreground">
          {feature.title}
        </h3>
        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-secondary">
          {feature.description}
        </p>
      </div>
    </SpotlightCard>
  );
}

export function FeatureBento() {
  return (
    <section id="fitur" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <ScrollReveal
          variant="blur-rise"
          className="mx-auto max-w-[660px] text-center"
        >
          <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.75rem]">
            Semua fitur HRIS penting, plus prediksi AI dan opsi custom
          </h2>
          <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
            Mulai dari absensi harian, cuti, lembur, sampai perhitungan payroll
            terhubung otomatis dalam satu sistem yang bisa mengikuti kebijakan
            perusahaan Anda.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {BENTO_FEATURES_LEFT.map((feature, idx) => (
              <ScrollReveal
                key={feature.id}
                variant={idx === 0 ? "corner-tl" : "corner-bl"}
                delay={idx * 0.08}
                className="h-full"
              >
                <FeatureCard feature={feature} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal
            variant="scale"
            delay={0.06}
            className="relative flex min-h-[500px] items-end justify-center overflow-hidden rounded-[28px] px-5 pt-9 pb-0"
          >
            <AnimatedSkyBackdrop variant="card" />
            <ScrollParallax
              offsetY={[44, -22]}
              className="relative z-10 translate-y-6"
            >
              <HrisMobileMockup activeModule="absensi" />
            </ScrollParallax>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {BENTO_FEATURES_RIGHT.map((feature, idx) => (
              <ScrollReveal
                key={feature.id}
                variant={idx === 0 ? "corner-tr" : "corner-br"}
                delay={0.04 + idx * 0.08}
                className="h-full"
              >
                <FeatureCard feature={feature} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

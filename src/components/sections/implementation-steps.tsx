"use client";

import { ArrowUpRight } from "lucide-react";
import {
  ScrollParallax,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { WORKFLOW_STEPS } from "@/data/preddie";

export function ImplementationSteps() {
  return (
    <section id="implementasi" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal variant="slide-left" className="max-w-[540px]">
            <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.75rem]">
              Kelola HR lebih rapi dalam 3 langkah sederhana
            </h2>
          </ScrollReveal>

          <ScrollReveal
            variant="slide-right"
            delay={0.1}
            className="flex max-w-[400px] flex-col items-start gap-5"
          >
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Tidak perlu repot rekap manual antar spreadsheet. Semua data
              absensi, pengajuan, payroll, dan prediksi AI langsung terhubung.
            </p>
            <a
              href="#kontak-demo"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.97]"
            >
              <span>Jadwalkan demo</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
          </ScrollReveal>
        </div>

        <StaggerGroup
          stagger={0.14}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {WORKFLOW_STEPS.map((step) => (
            <StaggerItem key={step.number} y={96} scale={0.86}>
              <div className="relative flex h-full min-h-[250px] flex-col justify-end overflow-hidden rounded-[26px] bg-white p-7 shadow-[0_14px_34px_-24px_rgba(22,36,86,0.16)]">
                <ScrollParallax
                  offsetY={[-20, 30]}
                  className="pointer-events-none absolute -top-4 right-6 select-none"
                >
                  <span
                    aria-hidden="true"
                    className="block text-[8.5rem] leading-none font-semibold tracking-[-0.05em] text-brand tabular-nums"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(180deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.32) 60%, rgba(0,0,0,0) 96%)",
                      maskImage:
                        "linear-gradient(180deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.32) 60%, rgba(0,0,0,0) 96%)",
                    }}
                  >
                    {step.number}
                  </span>
                </ScrollParallax>

                <div className="relative z-10 max-w-[290px] pt-16">
                  <h3 className="text-[19px] font-medium tracking-[-0.025em] text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

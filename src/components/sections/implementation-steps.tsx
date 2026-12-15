"use client";

import Image from "next/image";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";
import { WORKFLOW_STEPS } from "@/data/preddie";

export function ImplementationSteps() {
  return (
    <section id="implementasi" className="scroll-mt-[72px] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Monetrax Split Workflow Band: Left Sequential Steps + Right Architectural Cobalt Glass Photo */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div>
            <ScrollReveal variant="rise">
              <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3rem]">
                Kelola HR lebih rapi dalam 3 langkah sederhana.
              </h2>
              <p className="mt-4 max-w-[490px] text-[15.5px] leading-[1.6] text-ink-secondary">
                Tidak perlu repot rekap manual antar spreadsheet. Semua data
                absensi, pengajuan, payroll, dan prediksi AI langsung terhubung
                sesuai alur kerja perusahaan Anda.
              </p>
            </ScrollReveal>

            <StaggerGroup
              stagger={0.04}
              className="mt-10 divide-y divide-brand/[0.11] border-y border-brand/[0.11]"
            >
              {WORKFLOW_STEPS.map((step) => (
                <StaggerItem key={step.number} y={16} className="h-auto">
                  <div className="grid grid-cols-[36px_1fr] items-start gap-4 py-6">
                    <span className="pt-1 font-mono text-[12px] font-medium text-ink-muted tabular-nums">
                      0{step.number}
                    </span>
                    <div>
                      <h3 className="text-[18px] font-medium tracking-[-0.02em] text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-ink-secondary">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <ScrollReveal variant="rise" delay={0.05} className="mt-8">
              <ActionButton href="#kontak-demo" variant="dark" icon="plus">
                Jadwalkan demo
              </ActionButton>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="rise" delay={0.06}>
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[8px] border border-brand/[0.12] bg-[#0B162C]">
              <Image
                src="/images/architecture-corner.jpg"
                alt="Arsitektur kaca korporat modern melambangkan sistem HRIS yang terstruktur dan dapat disesuaikan"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover object-center"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

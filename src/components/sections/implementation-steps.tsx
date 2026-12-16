"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  ParallaxImageFrame,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";
import { WORKFLOW_STEPS } from "@/data/preddie";

export function ImplementationSteps() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ["start 75%", "end 55%"],
  });

  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="implementasi"
      className="scroll-mt-[72px] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Monetrax Split Workflow Band: Left Sequential Steps + Right Architectural Cobalt Glass Photo */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div>
            <ScrollReveal variant="mask-rise">
              <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3rem]">
                Mulai pakai tanpa mengganggu operasional harian.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="rise" delay={0.08}>
              <p className="mt-4 max-w-[490px] text-[15.5px] leading-[1.6] text-ink-secondary">
                Tidak perlu input ulang satu per satu. Tim kami mendampingi
                migrasi data dari Excel hingga seluruh departemen siap memakai
                absensi, payroll, dan prediksi AI.
              </p>
            </ScrollReveal>

            <div ref={stepsRef} className="relative mt-10 pl-5 sm:pl-6">
              {/* Vertical scroll-linked progress rail along the 3 steps */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-brand/[0.11]"
              >
                <motion.div
                  style={{ scaleY: prefersReduced ? 1 : railScaleY }}
                  className="h-full w-full origin-top bg-brand will-change-transform"
                />
              </div>

              <StaggerGroup
                stagger={0.11}
                delayChildren={0.06}
                columns={1}
                className="divide-y divide-brand/[0.11] border-y border-brand/[0.11]"
              >
                {WORKFLOW_STEPS.map((step) => (
                  <StaggerItem
                    key={step.number}
                    y={28}
                    scale={1}
                    className="h-auto"
                  >
                    <div className="grid grid-cols-[36px_1fr] items-start gap-4 py-6">
                      <span className="pt-1 font-mono text-[12px] font-medium text-ink-muted tabular-nums">
                        0{step.number}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[18px] font-medium tracking-[-0.02em] text-foreground">
                            {step.title}
                          </h3>
                          <span className="font-mono text-[11.5px] text-ink-muted">
                            {step.duration}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[14.5px] leading-[1.6] text-ink-secondary">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <ScrollReveal variant="rise" delay={0.14} className="mt-8">
              <ActionButton href="#kontak-demo" variant="dark" icon="plus">
                Jadwalkan demo
              </ActionButton>
            </ScrollReveal>
          </div>

          <ParallaxImageFrame
            offsetY={[-32, 32]}
            scaleRange={[1.14, 1.02]}
            className="aspect-[4/4.3] w-full rounded-[8px] border border-brand/[0.12] bg-[#0B162C]"
          >
            <Image
              src="/images/architecture-corner.jpg"
              alt="Arsitektur kaca korporat modern melambangkan sistem HRIS yang terstruktur dan dapat disesuaikan"
              fill
              quality={80}
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover object-center"
            />
          </ParallaxImageFrame>
        </div>
      </div>
    </section>
  );
}

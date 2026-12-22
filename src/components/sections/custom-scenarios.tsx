"use client";

import { Building2, Factory, Store, Truck } from "lucide-react";
import {
  ScrollLine,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";
import { CUSTOM_SCENARIOS } from "@/data/preddie";
import { ALLOWED_DEMO_SCOPES } from "@/lib/demo-form-validation";
import { cn } from "@/lib/utils";

const SCENARIO_ICON_MAP = {
  factory: Factory,
  store: Store,
  truck: Truck,
  building: Building2,
};

export function CustomScenarios() {
  const handleSelectCustom = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("preddiee:select-plan", {
          detail: ALLOWED_DEMO_SCOPES[2],
        })
      );
    }
  };

  return (
    <section
      id="kustomisasi"
      className="scroll-mt-[72px] border-t border-white/[0.08] bg-[#0B162C] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Asymmetric Editorial Split Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-white sm:text-[2.75rem] lg:text-[3rem]">
              Aturan kerja mengikuti cara tim Anda.
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="rise" delay={0.1}>
            <p className="max-w-[440px] text-pretty text-[15.5px] leading-[1.6] text-[#B5C2D9]">
              Setiap perusahaan punya pola shift, potongan keterlambatan, dan
              komponen payroll yang berbeda. Berikut contoh penyesuaian yang
              bisa langsung diterapkan di Preddiee.
            </p>
          </ScrollReveal>
        </div>

        {/* Hairline-Divided 2x2 Architectural Grid (Zero Nested Boxes, Zero Pill Clutter) */}
        <div className="mt-14">
          <ScrollLine className="bg-white/[0.14]" />
          <StaggerGroup
            stagger={0.08}
            delayChildren={0.05}
            columns={2}
            className="grid grid-cols-1 md:grid-cols-2"
          >
            {CUSTOM_SCENARIOS.map((item, idx) => {
              const Icon = SCENARIO_ICON_MAP[item.icon];
              return (
                <StaggerItem key={item.id} y={30} scale={1}>
                  <article
                    className={cn(
                      "flex h-full flex-col justify-between border-white/[0.11] py-8 transition-colors duration-150 md:py-10",
                      idx > 0 && "border-t",
                      idx === 0 && "md:border-t-0 md:pr-10",
                      idx === 1 && "md:border-t-0 md:border-l md:pl-10",
                      idx === 2 && "md:border-t md:pr-10",
                      idx === 3 && "md:border-t md:border-l md:pl-10"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-white/12 bg-white/[0.04] text-[#C4D0E5]">
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <h3 className="text-[19px] font-medium tracking-[-0.02em] text-white">
                            {item.sector}
                          </h3>
                        </div>
                        <span className="font-mono text-[11.5px] text-[#7F92B3] tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>

                      <p className="mt-6 text-[14px] leading-[1.65] text-[#8DA2C6]">
                        {item.challenge}
                      </p>

                      <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#E6EEF9]">
                        {item.solution}
                      </p>
                    </div>

                    <p className="mt-7 font-mono text-[11.5px] leading-relaxed text-[#7F92B3]">
                      {item.tags.join(" · ")}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
          <ScrollLine className="bg-white/[0.14]" delay={0.12} />
        </div>

        <ScrollReveal
          variant="rise"
          delay={0.1}
          className="mt-10 flex justify-start"
        >
          <ActionButton
            href="#kontak-demo"
            onClick={handleSelectCustom}
            variant="light"
            icon="plus"
            className="w-full sm:w-auto"
          >
            Konsultasi aturan custom
          </ActionButton>
        </ScrollReveal>
      </div>
    </section>
  );
}

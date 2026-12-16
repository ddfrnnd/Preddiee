"use client";

import { Check } from "lucide-react";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";
import { DEPLOYMENT_PLANS } from "@/data/preddie";
import { cn } from "@/lib/utils";

const PLAN_SCOPE_MAP: Record<string, string> = {
  "core-hris": "HRIS Standar (Bisa custom)",
  "full-predictive": "HRIS + Prediksi AI (Paket lengkap & custom)",
};

export function PricingPlans() {
  const handleSelectPlan = (planId: string) => {
    const scope = PLAN_SCOPE_MAP[planId];
    if (scope && typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("preddiee:select-plan", { detail: scope })
      );
    }
  };

  return (
    <section
      id="harga"
      className="scroll-mt-[72px] border-y border-brand/[0.11] bg-[#F5F7FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-[640px] text-center">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3rem]">
              Pilih paket sesuai kebutuhan perusahaan Anda.
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="rise" delay={0.08}>
            <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
              Tersedia paket HRIS standar maupun paket lengkap dengan prediksi
              ketidakhadiran AI. Keduanya dapat disesuaikan dengan aturan bisnis
              Anda.
            </p>
          </ScrollReveal>
        </div>

        <StaggerGroup
          stagger={0.12}
          delayChildren={0.06}
          columns={2}
          className="mx-auto mt-12 grid max-w-[920px] grid-cols-1 gap-6 md:grid-cols-2"
        >
          {DEPLOYMENT_PLANS.map((plan) => (
            <StaggerItem key={plan.id} y={40} scale={0.96}>
              <div
                className={cn(
                  "flex h-full flex-col justify-between rounded-[8px] p-7 sm:p-8",
                  plan.highlighted
                    ? "border border-[#1E335A] bg-[#0B162C] text-white"
                    : "border border-brand/[0.12] bg-white text-foreground"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[20px] font-medium tracking-[-0.02em]">
                      {plan.name}
                    </h3>
                    {plan.highlighted && (
                      <span className="rounded-[4px] border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-white uppercase">
                        Populer
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-[2.1rem] leading-none font-normal tracking-[-0.035em]">
                      {plan.scopeLabel}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[12px]",
                        plan.highlighted ? "text-[#9FB0CC]" : "text-ink-muted"
                      )}
                    >
                      / {plan.scopeUnit}
                    </span>
                  </div>

                  <p
                    className={cn(
                      "mt-4 text-[14px] leading-[1.6]",
                      plan.highlighted
                        ? "text-[#B5C2D9]"
                        : "text-ink-secondary"
                    )}
                  >
                    {plan.subtitle}
                  </p>

                  <div
                    className={cn(
                      "my-6 border-t",
                      plan.highlighted
                        ? "border-white/12"
                        : "border-brand/[0.11]"
                    )}
                  />

                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.55]"
                      >
                        <Check
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            plan.highlighted
                              ? "text-[#7AD6AD]"
                              : "text-[#2F7D5B]"
                          )}
                          strokeWidth={2.2}
                        />
                        <span
                          className={
                            plan.highlighted
                              ? "text-[#DCE6F5]"
                              : "text-foreground/85"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <ActionButton
                    href="#kontak-demo"
                    onClick={() => handleSelectPlan(plan.id)}
                    variant={plan.highlighted ? "light" : "dark"}
                    icon="plus"
                    fullWidth
                  >
                    {plan.cta}
                  </ActionButton>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

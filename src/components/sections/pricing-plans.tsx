import { ArrowUpRight, Check } from "lucide-react";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { DEPLOYMENT_PLANS } from "@/data/preddie";
import { cn } from "@/lib/utils";

export function PricingPlans() {
  return (
    <section id="harga" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <div className="lg:sticky lg:top-28">
            <ScrollReveal variant="slide-left">
              <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.65rem]">
                Pilih paket sesuai kebutuhan perusahaan Anda
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] text-ink-secondary">
                Tersedia paket HRIS standar maupun paket lengkap dengan prediksi
                kehadiran AI. Keduanya dapat disesuaikan dengan aturan bisnis Anda.
              </p>
            </ScrollReveal>
          </div>

          <StaggerGroup
            stagger={0.1}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {DEPLOYMENT_PLANS.map((plan) => (
              <StaggerItem key={plan.id}>
                <div
                  className={cn(
                    "flex h-full flex-col justify-between rounded-[28px] p-8",
                    plan.highlighted
                      ? "bg-brand text-white shadow-[0_24px_54px_-20px_rgba(22,36,86,0.45)]"
                      : "bg-white text-foreground shadow-[0_14px_34px_-24px_rgba(22,36,86,0.16)]"
                  )}
                >
                  <div>
                    <h3 className="text-[20px] font-medium tracking-[-0.025em]">
                      {plan.name}
                    </h3>
                    <p
                      className={cn(
                        "mt-1.5 text-[14px] leading-relaxed",
                        plan.highlighted ? "text-white/75" : "text-ink-secondary"
                      )}
                    >
                      {plan.subtitle}
                    </p>

                    <div className="mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="text-[1.9rem] leading-none font-semibold tracking-[-0.035em]">
                        {plan.scopeLabel}
                      </span>
                      <span
                        className={cn(
                          "text-[13px]",
                          plan.highlighted ? "text-white/75" : "text-ink-muted"
                        )}
                      >
                        · {plan.scopeUnit}
                      </span>
                    </div>

                    <a
                      href="#kontak-demo"
                      className={cn(
                        "mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-[14px] font-medium transition-[background-color,transform] duration-150 active:scale-[0.97]",
                        plan.highlighted
                          ? "bg-white text-brand hover:bg-white/92"
                          : "bg-brand text-white hover:bg-brand-hover"
                      )}
                    >
                      <span>{plan.cta}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </a>

                    <ul className="mt-8 space-y-3.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.5]"
                        >
                          <Check
                            className={cn(
                              "mt-0.5 h-4 w-4 shrink-0",
                              plan.highlighted ? "text-white" : "text-brand"
                            )}
                            strokeWidth={2.2}
                          />
                          <span
                            className={
                              plan.highlighted
                                ? "text-white/90"
                                : "text-foreground/85"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

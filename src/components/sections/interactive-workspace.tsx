"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monitor, Smartphone } from "lucide-react";
import { HrisDashboardMockup } from "@/components/mockups/hris-dashboard-mockup";
import { HrisMobileMockup } from "@/components/mockups/hris-mobile-mockup";
import {
  ScrollParallax,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { WORKSPACE_MODULES, type WorkspaceModuleId } from "@/data/preddie";
import { cn } from "@/lib/utils";

const ACTIVE_SCREEN_LABELS: Record<
  "dashboard" | "mobile",
  Record<WorkspaceModuleId, string>
> = {
  dashboard: {
    absensi: "Jadwal shift",
    prediksi: "Prediksi AI",
    payroll: "Payroll",
    approval: "Data karyawan",
  },
  mobile: {
    absensi: "Absen harian",
    prediksi: "Riwayat absensi",
    payroll: "Pengumuman HR",
    approval: "Pengajuan",
  },
};

export function InteractiveWorkspace() {
  const [activeId, setActiveId] = useState<WorkspaceModuleId>("prediksi");
  const [deviceView, setDeviceView] = useState<"dashboard" | "mobile">(
    "dashboard"
  );
  const activeScreenLabel = ACTIVE_SCREEN_LABELS[deviceView][activeId];

  return (
    <section
      id="workspace"
      className="scroll-mt-[72px] border-y border-brand/[0.11] bg-[#F5F7FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.88fr_1.22fr] lg:gap-14">
          {/* Left Column: Regular-Weight Display Heading + Hairline Interactive Accordion */}
          <div>
            <ScrollReveal variant="mask-rise">
              <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.65rem]">
                Satu sistem untuk tim HR dan karyawan Anda.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="rise" delay={0.08}>
              <p className="mt-4 max-w-[460px] text-[15.5px] leading-[1.6] text-ink-secondary">
                Pilih modul di bawah dan ganti tampilan antara Portal Admin HR
                dan Portal Karyawan untuk melihat langsung cara kerjanya.
              </p>
            </ScrollReveal>

            <StaggerGroup
              stagger={0.075}
              delayChildren={0.08}
              columns={1}
              className="mt-9 divide-y divide-brand/[0.11] border-y border-brand/[0.11]"
            >
              {WORKSPACE_MODULES.map((mod, idx) => {
                const isOpen = mod.id === activeId;
                return (
                  <StaggerItem key={mod.id} y={24} scale={1} className="h-auto">
                    <div
                      className={cn(
                        "transition-colors duration-150",
                        isOpen ? "bg-white px-4 -mx-4 rounded-[6px]" : ""
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveId(mod.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left transition-[color,transform] duration-150 active:scale-[0.99]"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[11.5px] text-ink-muted tabular-nums">
                            0{idx + 1}
                          </span>
                          <span
                            className={cn(
                              "text-[16.5px] font-medium tracking-[-0.015em] transition-colors",
                              isOpen
                                ? "text-brand"
                                : "text-foreground/78 hover:text-foreground"
                            )}
                          >
                            {mod.title}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "h-2 w-2 shrink-0 rounded-[2px] transition-colors duration-150",
                            isOpen ? "bg-brand" : "bg-[#C5D0E2]"
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                              transition: {
                                duration: 0.2,
                                ease: [0.23, 1, 0.32, 1],
                              },
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                              transition: {
                                duration: 0.14,
                                ease: [0.4, 0, 1, 1],
                              },
                            }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 pl-7 pr-4 text-[14.5px] leading-[1.6] text-ink-secondary">
                              {mod.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>

          {/* Right Column: Institutional Dark Navy Architectural Stage */}
          <ScrollParallax offsetY={[22, -22]}>
            <ScrollReveal
              variant="scale"
              delay={0.08}
              className="relative overflow-hidden rounded-[10px] border border-[#1E335A] bg-[#0B162C] p-4 sm:p-6"
            >
            <div className="relative z-10 flex flex-col">
              <div className="mb-4 flex flex-col items-start gap-3 sm:mb-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="grid w-full grid-cols-2 rounded-[8px] border border-white/12 bg-[#11203B] p-1 sm:inline-flex sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setDeviceView("dashboard")}
                    className={cn(
                      "inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] px-2.5 text-[12px] font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-[#8DA2C6] sm:min-h-9 sm:px-3.5 sm:text-[12.5px]",
                      deviceView === "dashboard"
                        ? "bg-white text-foreground"
                        : "text-[#B5C2D9] hover:text-white"
                    )}
                  >
                    <Monitor
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.85}
                    />
                    <span>Portal Admin HR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeviceView("mobile")}
                    className={cn(
                      "inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] px-2.5 text-[12px] font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-[#8DA2C6] sm:min-h-9 sm:px-3.5 sm:text-[12.5px]",
                      deviceView === "mobile"
                        ? "bg-white text-foreground"
                        : "text-[#B5C2D9] hover:text-white"
                    )}
                  >
                    <Smartphone
                      className="h-3.5 w-3.5 shrink-0"
                      strokeWidth={1.85}
                    />
                    <span>Portal Karyawan</span>
                  </button>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#2F7D5B]/35 bg-[#2F7D5B]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#7AD6AD]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4CD49A]" />
                  <span>Tampilan asli · {activeScreenLabel}</span>
                </span>
              </div>

              <div className="flex min-h-0 items-center justify-center py-1 sm:min-h-[430px] sm:py-0">
                <AnimatePresence mode="wait">
                  {deviceView === "dashboard" ? (
                    <motion.div
                      key="dashboard-view"
                      initial={{ opacity: 0, scale: 0.99 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        transition: {
                          duration: 0.14,
                          ease: [0.23, 1, 0.32, 1],
                        },
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.99,
                        transition: {
                          duration: 0.11,
                          ease: [0.4, 0, 1, 1],
                        },
                      }}
                      className="w-full"
                    >
                      <HrisDashboardMockup
                        activeModule={activeId}
                        compact
                        tone="dark"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="mobile-view"
                      initial={{ opacity: 0, scale: 0.99 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        transition: {
                          duration: 0.14,
                          ease: [0.23, 1, 0.32, 1],
                        },
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.99,
                        transition: {
                          duration: 0.11,
                          ease: [0.4, 0, 1, 1],
                        },
                      }}
                      className="w-full py-2"
                    >
                      <HrisMobileMockup activeModule={activeId} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            </ScrollReveal>
          </ScrollParallax>
        </div>
      </div>
    </section>
  );
}

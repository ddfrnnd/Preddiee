"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monitor, Smartphone } from "lucide-react";
import { HrisDashboardMockup } from "@/components/mockups/hris-dashboard-mockup";
import { HrisMobileMockup } from "@/components/mockups/hris-mobile-mockup";
import {
  ScrollParallax,
  ScrollReveal,
} from "@/components/motion/scroll-reveal";
import { AnimatedSkyBackdrop } from "@/components/visuals/animated-sky-backdrop";
import { WORKSPACE_MODULES, type WorkspaceModuleId } from "@/data/preddie";
import { cn } from "@/lib/utils";

export function InteractiveWorkspace() {
  const [activeId, setActiveId] = useState<WorkspaceModuleId>("prediksi");
  const [deviceView, setDeviceView] = useState<"dashboard" | "mobile">(
    "dashboard"
  );

  return (
    <section id="workspace" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.2fr] lg:gap-14">
          {/* Left Column: Heading + Interactive Accordion List */}
          <ScrollReveal variant="slide-left">
            <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.65rem]">
              Satu sistem untuk tim HR dan karyawan Anda
            </h2>
            <p className="mt-4 max-w-[470px] text-[15.5px] leading-[1.6] text-ink-secondary">
              Pilih modul di bawah dan ganti tampilan antara Portal Admin HR dan
              Portal Karyawan untuk melihat langsung cara kerjanya.
            </p>

            <div className="mt-9 divide-y divide-brand/10 border-y border-brand/10">
              {WORKSPACE_MODULES.map((mod) => {
                const isOpen = mod.id === activeId;
                return (
                  <div key={mod.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(mod.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors"
                    >
                      <span
                        className={cn(
                          "text-[17.5px] font-medium tracking-[-0.02em] transition-colors",
                          isOpen
                            ? "text-brand"
                            : "text-foreground/75 hover:text-foreground"
                        )}
                      >
                        {mod.title}
                      </span>
                      <span
                        className={cn(
                          "h-2 w-2 shrink-0 rounded-full transition-colors duration-200",
                          isOpen ? "bg-brand" : "bg-brand/20"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.24,
                            ease: [0.23, 1, 0.32, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-4 text-[14.5px] leading-[1.65] text-ink-secondary">
                            {mod.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Right Column: Framed Sky-Cloud Panel with Live Portal HR / Mobile Switcher */}
          <ScrollReveal
            variant="slide-right"
            delay={0.08}
            className="relative overflow-hidden rounded-[30px] p-5 sm:p-7"
          >
            <AnimatedSkyBackdrop variant="card" />

            <div className="relative z-10 flex flex-col">
              <div className="mb-6 flex items-center justify-center">
                <div className="inline-flex rounded-full bg-white/90 p-1 shadow-[0_8px_22px_-10px_rgba(22,36,86,0.22)] backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setDeviceView("dashboard")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors duration-150",
                      deviceView === "dashboard"
                        ? "bg-brand text-white"
                        : "text-foreground/75 hover:text-foreground"
                    )}
                  >
                    <Monitor className="h-3.5 w-3.5" strokeWidth={1.9} />
                    <span>Portal Admin HR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeviceView("mobile")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors duration-150",
                      deviceView === "mobile"
                        ? "bg-brand text-white"
                        : "text-foreground/75 hover:text-foreground"
                    )}
                  >
                    <Smartphone className="h-3.5 w-3.5" strokeWidth={1.9} />
                    <span>Portal Karyawan</span>
                  </button>
                </div>
              </div>

              <ScrollParallax
                offsetY={[28, -22]}
                className="flex min-h-[420px] items-center justify-center"
              >
                <AnimatePresence mode="wait">
                  {deviceView === "dashboard" ? (
                    <motion.div
                      key="dashboard-view"
                      initial={{ opacity: 0, scale: 0.96, filter: "blur(3px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 0.96, filter: "blur(3px)" }}
                      transition={{
                        duration: 0.24,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="w-full"
                    >
                      <HrisDashboardMockup activeModule={activeId} compact />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="mobile-view"
                      initial={{ opacity: 0, scale: 0.96, filter: "blur(3px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 0.96, filter: "blur(3px)" }}
                      transition={{
                        duration: 0.24,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="w-full"
                    >
                      <HrisMobileMockup activeModule={activeId} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScrollParallax>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

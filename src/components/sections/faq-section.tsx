"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { FAQ_ITEMS } from "@/data/preddie";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="scroll-mt-[72px] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <ScrollReveal variant="mask-rise">
              <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.65rem]">
                Pertanyaan yang sering diajukan.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="rise" delay={0.08}>
              <p className="mt-4 max-w-[400px] text-pretty text-[15px] leading-[1.6] text-ink-secondary">
                Informasi singkat seputar fitur HRIS, opsi kustomisasi, prediksi
                ketidakhadiran AI, dan aturan payroll Indonesia di Preddiee.
              </p>
            </ScrollReveal>
          </div>

          <StaggerGroup
            stagger={0.075}
            delayChildren={0.06}
            columns={1}
            className="divide-y divide-brand/[0.11] border-y border-brand/[0.11]"
          >
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <StaggerItem
                  key={item.question}
                  y={24}
                  scale={1}
                  className="h-auto py-5 sm:py-6"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group flex w-full items-center justify-between gap-6 text-left transition-colors"
                  >
                    <span className="text-[16.5px] font-medium tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand sm:text-[17.5px]">
                      {item.question}
                    </span>
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-brand/[0.12] bg-[#F5F7FA] text-brand transition-[background-color,border-color,color,transform] duration-150 group-hover:border-brand group-hover:bg-brand group-hover:text-white group-active:scale-[0.95]"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={2} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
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
                        <p className="mt-3.5 max-w-[660px] pr-12 text-[14.5px] leading-[1.65] text-ink-secondary">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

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
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        <ScrollReveal
          variant="blur-rise"
          className="mx-auto max-w-[580px] text-center"
        >
          <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.75rem]">
            Pertanyaan yang sering diajukan
          </h2>
          <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
            Informasi singkat seputar fitur HRIS, opsi kustomisasi, prediksi
            kehadiran AI, dan aturan payroll di Preddiee.
          </p>
        </ScrollReveal>

        <StaggerGroup
          stagger={0.09}
          className="mt-14 divide-y divide-brand/10 border-y border-brand/10"
        >
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <StaggerItem
                key={item.question}
                y={42}
                className="h-auto py-5 sm:py-6"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 text-left"
                >
                  <span className="text-[17px] font-medium tracking-[-0.02em] text-foreground sm:text-[18.5px]">
                    {item.question}
                  </span>
                  {/* Zentivo Signature Circular Solid Brand +/- Button */}
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-transform duration-150 active:scale-[0.94]"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2.2} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.2} />
                    )}
                  </span>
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
                      <p className="mt-3.5 max-w-[680px] pr-12 text-[15px] leading-[1.65] text-ink-secondary">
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
    </section>
  );
}

"use client";

import { Building2 } from "lucide-react";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { INDUSTRY_SECTORS } from "@/data/preddie";

const SECTOR_ITEMS: LogoItem[] = INDUSTRY_SECTORS.map((sector) => ({
  title: sector,
  ariaLabel: `Industri ${sector}`,
  node: (
    <div className="inline-flex items-center gap-2.5 px-2.5 text-ink-muted/85 transition-colors duration-200 hover:text-brand">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand/[0.06] text-brand/75">
        <Building2 className="h-3.5 w-3.5" strokeWidth={1.75} />
      </span>
      <span className="text-[13.5px] font-semibold tracking-[0.02em] whitespace-nowrap">
        {sector}
      </span>
    </div>
  ),
}));

export function LogoMarquee() {
  return (
    <section
      aria-label="Cocok untuk berbagai jenis bisnis"
      className="py-12 sm:py-16"
    >
      <ScrollReveal variant="rise" className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <p className="mb-7 text-center text-[13.5px] font-medium text-ink-muted">
          Fleksibel digunakan dan disesuaikan untuk berbagai jenis operasional bisnis
        </p>
        <LogoLoop
          logos={SECTOR_ITEMS}
          speed={44}
          direction="left"
          gap={38}
          logoHeight={34}
          pauseOnHover
          fadeOut
          fadeOutColor="#F6F8FA"
          ariaLabel="Daftar sektor bisnis yang cocok menggunakan Preddiee"
        />
      </ScrollReveal>
    </section>
  );
}

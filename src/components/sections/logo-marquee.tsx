"use client";

import { Building2 } from "lucide-react";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { INDUSTRY_SECTORS } from "@/data/preddie";

const SECTOR_ITEMS: LogoItem[] = INDUSTRY_SECTORS.map((sector) => ({
  title: sector,
  ariaLabel: `Industri ${sector}`,
  node: (
    <div className="inline-flex items-center gap-2.5 px-2.5 text-ink-muted transition-colors duration-150 hover:text-brand">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-[5px] border border-brand/[0.11] bg-[#F5F7FA] text-brand/80">
        <Building2 className="h-3.5 w-3.5" strokeWidth={1.75} />
      </span>
      <span className="text-[12.5px] font-medium tracking-[0.06em] whitespace-nowrap">
        {sector}
      </span>
    </div>
  ),
}));

export function LogoMarquee() {
  return (
    <section
      aria-label="Cocok untuk berbagai jenis bisnis"
      className="border-b border-brand/[0.11] bg-white py-10 sm:py-12"
    >
      <ScrollReveal variant="rise" className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <p className="mb-6 text-center text-[13px] font-normal text-ink-muted">
          Fleksibel digunakan dan disesuaikan untuk berbagai jenis operasional bisnis
        </p>
        <LogoLoop
          logos={SECTOR_ITEMS}
          speed={42}
          direction="left"
          gap={38}
          logoHeight={32}
          pauseOnHover
          fadeOut
          fadeOutColor="#FFFFFF"
          ariaLabel="Daftar sektor bisnis yang cocok menggunakan Preddiee"
        />
      </ScrollReveal>
    </section>
  );
}

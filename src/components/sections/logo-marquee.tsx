import { Building2 } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { INDUSTRY_SECTORS } from "@/data/preddie";

function SectorChip({ sector }: { sector: string }) {
  return (
    <li className="inline-flex shrink-0 items-center gap-2.5 pr-9 text-ink-muted transition-colors duration-150 hover:text-brand">
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-[5px] border border-brand/[0.11] bg-[#F5F7FA] text-brand/80">
        <Building2 className="h-3.5 w-3.5" strokeWidth={1.75} />
      </span>
      <span className="whitespace-nowrap text-[12.5px] font-medium tracking-[0.06em]">
        {sector}
      </span>
    </li>
  );
}

export function LogoMarquee() {
  return (
    <section
      aria-label="Cocok untuk berbagai jenis bisnis"
      className="border-b border-brand/[0.11] bg-white py-10 sm:py-12"
    >
      <ScrollReveal
        variant="rise"
        className="mx-auto max-w-[1200px] px-4 sm:px-6"
      >
        <p className="mb-6 text-center text-[13px] font-normal text-ink-muted">
          Fleksibel digunakan dan disesuaikan untuk berbagai jenis operasional
          bisnis
        </p>

        <div
          role="region"
          aria-label="Daftar sektor bisnis yang cocok menggunakan Preddiee"
          className="preddie-marquee-mask relative overflow-hidden"
        >
          <div className="preddie-marquee-track flex w-max">
            <ul className="flex shrink-0 items-center py-1">
              {INDUSTRY_SECTORS.map((sector) => (
                <SectorChip key={sector} sector={sector} />
              ))}
            </ul>
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center py-1"
            >
              {INDUSTRY_SECTORS.map((sector) => (
                <SectorChip key={`dup-${sector}`} sector={sector} />
              ))}
            </ul>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

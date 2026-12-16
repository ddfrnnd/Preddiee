import { Check } from "lucide-react";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { ROLE_PERSPECTIVES } from "@/data/preddie";

export function TestimonialsMarquee() {
  return (
    <section id="peran" className="scroll-mt-[72px] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3rem]">
              Nyaman dipakai tim HR, karyawan, dan manajemen.
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="rise" delay={0.1}>
            <p className="max-w-[440px] text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
              Setiap peran mendapat tampilan dan hak akses yang sesuai dengan
              tugas hariannya agar operasional lebih cepat dan data tetap aman.
            </p>
          </ScrollReveal>
        </div>

        <StaggerGroup
          stagger={0.1}
          delayChildren={0.06}
          columns={3}
          className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {ROLE_PERSPECTIVES.map((item) => (
            <StaggerItem key={item.role} y={36} scale={0.96}>
              <article className="flex h-full flex-col justify-between rounded-[8px] border border-brand/[0.11] bg-[#F5F7FA] p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-brand font-mono text-xs font-medium text-white">
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[17.5px] font-medium tracking-[-0.02em] text-foreground">
                        {item.role}
                      </h3>
                      <p className="truncate text-[12.5px] text-ink-muted">
                        {item.surface}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-[14.5px] leading-[1.6] text-ink-secondary">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-brand/[0.11] pt-5">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-foreground/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7D5B]"
                        strokeWidth={2.2}
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

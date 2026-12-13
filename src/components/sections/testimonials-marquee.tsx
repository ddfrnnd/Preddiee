import { Check } from "lucide-react";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { ROLE_PERSPECTIVES } from "@/data/preddie";

export function TestimonialsMarquee() {
  return (
    <section id="peran" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <ScrollReveal
          variant="blur-rise"
          className="mx-auto max-w-[620px] text-center"
        >
          <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.75rem]">
            Nyaman dipakai tim HR, karyawan, dan manajemen
          </h2>
          <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
            Setiap peran mendapat tampilan dan hak akses yang sesuai dengan
            tugas hariannya agar data tetap aman dan rapi.
          </p>
        </ScrollReveal>

        <StaggerGroup
          stagger={0.09}
          className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {ROLE_PERSPECTIVES.map((item) => (
            <StaggerItem key={item.role}>
              <article className="flex h-full flex-col justify-between rounded-[26px] bg-white p-7 shadow-[0_14px_34px_-24px_rgba(22,36,86,0.16)]">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[18px] font-medium tracking-[-0.02em] text-foreground">
                        {item.role}
                      </h3>
                      <p className="truncate text-[12.5px] text-ink-muted">
                        {item.surface}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-[14.5px] leading-[1.65] text-ink-secondary">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-brand/[0.08] pt-5">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-[13.5px] leading-[1.5] text-foreground/85"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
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

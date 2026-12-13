import {
  BrainCircuit,
  CalendarCheck2,
  FileSpreadsheet,
  Lock,
  MapPin,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { PreddieLogo } from "@/components/brand/preddie-logo";
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";

const MATRIX_CELLS: Array<{
  type: "empty" | "center" | "node";
  label?: string;
  sub?: string;
  icon?: typeof Monitor;
}> = [
  // Row 1 (5 cols)
  { type: "empty" },
  { type: "node", label: "Portal Admin HR", sub: "Dashboard web HR", icon: Monitor },
  { type: "empty" },
  { type: "node", label: "Portal Karyawan", sub: "Akses langsung di HP", icon: Smartphone },
  { type: "empty" },
  // Row 2
  { type: "node", label: "Absensi GPS", sub: "Lokasi & selfie", icon: MapPin },
  { type: "empty" },
  { type: "center" },
  { type: "empty" },
  { type: "node", label: "Prediksi AI", sub: "Deteksi absen 7 hari", icon: BrainCircuit },
  // Row 3
  { type: "empty" },
  { type: "node", label: "Jadwal & Excel", sub: "Atur shift & impor", icon: FileSpreadsheet },
  { type: "node", label: "Cuti & lembur", sub: "Persetujuan online", icon: CalendarCheck2 },
  { type: "node", label: "Payroll Indonesia", sub: "PPh 21 TER & BPJS", icon: ShieldCheck },
  { type: "node", label: "Modul custom", sub: "Sesuai kebijakan tim", icon: Lock },
];

export function IntegrationsMatrix() {
  return (
    <section id="arsitektur" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <ScrollReveal
          variant="blur-rise"
          className="mx-auto max-w-[630px] text-center"
        >
          <h2 className="text-balance text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] text-foreground sm:text-[2.75rem]">
            Semua proses HR saling terhubung otomatis
          </h2>
          <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
            Data yang diisi karyawan di HP langsung mengalir ke rekap absensi,
            persetujuan, payroll, prediksi AI, hingga modul custom di Portal
            Admin HR.
          </p>
        </ScrollReveal>

        {/* Desktop Architectural Hairline Matrix */}
        <ScrollReveal
          variant="scale"
          delay={0.06}
          className="relative mx-auto mt-14 hidden max-w-[840px] md:block"
        >
          <div
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 84% at 50% 50%, #000 58%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 84% 84% at 50% 50%, #000 58%, transparent 100%)",
            }}
          >
            <StaggerGroup
              stagger={0.075}
              delayChildren={0.08}
              className="grid grid-cols-5 overflow-hidden"
            >
              {MATRIX_CELLS.map((cell, index) => (
                <div
                  key={index}
                  className="flex h-[138px] flex-col items-center justify-center border border-brand/[0.12] p-3 text-center transition-colors duration-200 hover:bg-white/60"
                >
                  {cell.type === "center" ? (
                    <StaggerItem
                      y={36}
                      scale={0.78}
                      className="flex flex-col items-center justify-center gap-1.5"
                    >
                      <PreddieLogo showWordmark={false} size="lg" />
                      <span className="text-[11px] font-semibold tracking-[-0.01em] text-brand">
                        Preddiee
                      </span>
                    </StaggerItem>
                  ) : cell.type === "node" && cell.icon ? (
                    <StaggerItem
                      y={44}
                      scale={0.82}
                      className="flex flex-col items-center justify-center"
                    >
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand shadow-[0_10px_24px_-14px_rgba(22,36,86,0.28)]">
                        <cell.icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="mt-2.5 text-[12.5px] font-medium text-foreground">
                        {cell.label}
                      </span>
                      <span className="text-[10.5px] text-ink-muted">
                        {cell.sub}
                      </span>
                    </StaggerItem>
                  ) : null}
                </div>
              ))}
            </StaggerGroup>
          </div>
        </ScrollReveal>

        {/* Mobile Clean 2-Column Stack Grid */}
        <StaggerGroup
          stagger={0.055}
          className="mt-10 grid grid-cols-2 gap-3 md:hidden"
        >
          {MATRIX_CELLS.filter((c) => c.type === "node").map((cell) => {
            const Icon = cell.icon!;
            return (
              <StaggerItem key={cell.label}>
                <div className="flex h-full items-center gap-3 rounded-2xl bg-white p-3.5 shadow-[0_10px_24px_-18px_rgba(22,36,86,0.18)]">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-foreground">
                      {cell.label}
                    </p>
                    <p className="truncate text-[11px] text-ink-muted">
                      {cell.sub}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

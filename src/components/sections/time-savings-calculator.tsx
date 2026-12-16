"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";
import { cn } from "@/lib/utils";

const EMPLOYEE_PRESETS = [50, 150, 300, 500, 1000] as const;

type WorkPattern = "reguler" | "multi-shift";

export function TimeSavingsCalculator() {
  const [employeeCount, setEmployeeCount] = useState<number>(250);
  const [workPattern, setWorkPattern] = useState<WorkPattern>("multi-shift");

  const shiftFactor = workPattern === "multi-shift" ? 1.35 : 1;

  // Conservative illustrative time saved per month compared to manual spreadsheet workflows
  const attendanceHours = Math.max(
    4,
    Math.round(employeeCount * 0.095 * shiftFactor)
  );
  const requestsHours = Math.max(
    2,
    Math.round(employeeCount * 0.055 * shiftFactor)
  );
  const payrollHours = Math.max(3, Math.round(employeeCount * 0.075));

  const totalHours = attendanceHours + requestsHours + payrollHours;
  const workDaysSaved = (totalHours / 8).toFixed(1).replace(".", ",");
  const yearlyHours = totalHours * 12;

  const breakdown = [
    {
      index: "01",
      label: "Rekap absensi & jadwal shift",
      hours: attendanceHours,
    },
    {
      index: "02",
      label: "Cuti, izin, lembur & koreksi",
      hours: requestsHours,
    },
    {
      index: "03",
      label: "Hitung payroll, PPh 21 & BPJS",
      hours: payrollHours,
    },
  ];

  const handleCarryEstimate = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("preddiee:select-plan", {
          detail: {
            scope: "HRIS + Prediksi AI (Paket lengkap & custom)",
            employeeCount,
            workPattern:
              workPattern === "multi-shift"
                ? "Multi-shift / multi-cabang"
                : "Jam kerja reguler",
          },
        })
      );
    }
  };

  return (
    <section
      id="kalkulator"
      className="scroll-mt-[72px] border-y border-brand/[0.11] bg-[#F5F7FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Asymmetric Editorial Split Header (Consistent With Every Other Section) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-foreground sm:text-[2.75rem] lg:text-[3rem]">
              Estimasi waktu HR yang dihemat setiap bulan.
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="rise" delay={0.1}>
            <p className="max-w-[440px] text-pretty text-[15.5px] leading-[1.6] text-ink-secondary">
              Sesuaikan jumlah karyawan dan pola kerja tim Anda untuk melihat
              gambaran jam kerja HR yang terpangkas saat absensi dan payroll
              berjalan otomatis.
            </p>
          </ScrollReveal>
        </div>

        {/* Unified Architectural Split Sheet (Matches ComparisonTrust & PricingPlans) */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[8px] border border-brand/[0.12] bg-white lg:grid-cols-[1.02fr_0.98fr]">
          {/* Left Half: Clean Architectural Controls */}
          <ScrollReveal
            variant="rise"
            delay={0.04}
            className="flex flex-col justify-between p-6 sm:p-9"
          >
            <div>
              {/* Employee Count */}
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="hr-employee-range"
                    className="text-[14px] font-medium text-foreground"
                  >
                    Jumlah karyawan aktif
                  </label>
                  <span className="font-mono text-[20px] font-normal tracking-[-0.02em] text-foreground tabular-nums">
                    {employeeCount.toLocaleString("id-ID")} orang
                  </span>
                </div>

                <div className="mt-5">
                  <input
                    id="hr-employee-range"
                    type="range"
                    min={25}
                    max={1000}
                    step={25}
                    value={employeeCount}
                    aria-valuetext={`${employeeCount} karyawan`}
                    onChange={(e) => setEmployeeCount(Number(e.target.value))}
                    className="preddie-range w-full cursor-pointer"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[11px] text-ink-muted tabular-nums">
                    <span>25</span>
                    <span>250</span>
                    <span>500</span>
                    <span>750</span>
                    <span>1.000</span>
                  </div>
                </div>

                {/* Hairline Segmented Quick Presets */}
                <div className="mt-5 grid grid-cols-5 divide-x divide-brand/[0.12] overflow-hidden rounded-[6px] border border-brand/[0.14]">
                  {EMPLOYEE_PRESETS.map((preset) => {
                    const isSelected = employeeCount === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setEmployeeCount(preset)}
                        className={cn(
                          "inline-flex min-h-11 items-center justify-center font-mono text-[12px] font-medium tabular-nums transition-colors duration-150 sm:min-h-10 sm:text-[12.5px]",
                          isSelected
                            ? "bg-brand text-white"
                            : "bg-white text-foreground hover:bg-[#F5F7FA]"
                        )}
                      >
                        {preset.toLocaleString("id-ID")}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Work Pattern Segmented Control */}
              <div className="mt-8 border-t border-brand/[0.11] pt-7">
                <p className="text-[14px] font-medium text-foreground">
                  Pola kerja operasional
                </p>

                <div className="mt-3.5 grid grid-cols-2 divide-x divide-brand/[0.12] overflow-hidden rounded-[6px] border border-brand/[0.14]">
                  <button
                    type="button"
                    onClick={() => setWorkPattern("reguler")}
                    aria-pressed={workPattern === "reguler"}
                    className={cn(
                      "inline-flex min-h-11 items-center justify-center px-3 text-[13px] font-medium transition-colors duration-150 sm:text-[13.5px]",
                      workPattern === "reguler"
                        ? "bg-brand text-white"
                        : "bg-white text-foreground hover:bg-[#F5F7FA]"
                    )}
                  >
                    Jam kerja reguler
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkPattern("multi-shift")}
                    aria-pressed={workPattern === "multi-shift"}
                    className={cn(
                      "inline-flex min-h-11 items-center justify-center px-3 text-[13px] font-medium transition-colors duration-150 sm:text-[13.5px]",
                      workPattern === "multi-shift"
                        ? "bg-brand text-white"
                        : "bg-white text-foreground hover:bg-[#F5F7FA]"
                    )}
                  >
                    Multi-shift / cabang
                  </button>
                </div>

                <p className="mt-3 text-[13px] leading-[1.55] text-ink-muted">
                  {workPattern === "multi-shift"
                    ? "Cocok untuk pabrik, ritel, F&B, atau logistik dengan jadwal bergilir dan banyak lokasi absen."
                    : "Cocok untuk perkantoran atau tim jasa dengan satu jadwal jam kerja standar."}
                </p>
              </div>
            </div>

            <p className="mt-8 border-t border-brand/[0.11] pt-5 text-[12.5px] leading-[1.55] text-ink-muted">
              Estimasi ilustrasi dibanding rekap spreadsheet manual (asumsi 8
              jam kerja per hari). Hasil aktual bergantung pada aturan tiap
              perusahaan.
            </p>
          </ScrollReveal>

          {/* Right Half: Institutional Dark Navy Output Ledger */}
          <ScrollReveal
            variant="rise"
            delay={0.12}
            className="flex flex-col justify-between border-t border-[#1E335A] bg-[#0B162C] p-6 text-white sm:p-9 lg:border-t-0 lg:border-l"
          >
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#8DA2C6] uppercase">
                Estimasi penghematan bulanan
              </p>

              <div className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-mono text-[3rem] leading-none font-normal tracking-[-0.035em] text-white tabular-nums sm:text-[3.6rem]">
                  {totalHours.toLocaleString("id-ID")} jam
                </span>
                <span className="text-[15px] text-[#9FB0CC]">/ bulan</span>
              </div>

              <p className="mt-3 font-mono text-[12.5px] text-[#B5C2D9] tabular-nums">
                Setara {workDaysSaved} hari kerja HR ·{" "}
                {yearlyHours.toLocaleString("id-ID")} jam / tahun
              </p>

              {/* Clean Hairline Breakdown Ledger (No Progress Bar Clutter) */}
              <div className="mt-8 divide-y divide-white/[0.1] border-y border-white/[0.1]">
                {breakdown.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 py-4 text-[14px]"
                  >
                    <span className="flex items-baseline gap-3 text-[#DCE6F5]">
                      <span className="font-mono text-[11px] text-[#7F92B3] tabular-nums">
                        {row.index}
                      </span>
                      <span>{row.label}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[13.5px] text-white tabular-nums">
                      ~{row.hours} jam
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <ActionButton
                href="#kontak-demo"
                onClick={handleCarryEstimate}
                variant="light"
                icon="arrow"
                fullWidth
              >
                {`Jadwalkan demo untuk ${employeeCount.toLocaleString("id-ID")} karyawan`}
              </ActionButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

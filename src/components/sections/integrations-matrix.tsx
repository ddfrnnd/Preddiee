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
import {
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";

const ECOSYSTEM_MODULES = [
  {
    label: "Portal Admin HR",
    description:
      "Dashboard web terpusat untuk manajemen karyawan, rekap absensi, persetujuan, dan payroll.",
    icon: Monitor,
  },
  {
    label: "Portal Karyawan",
    description:
      "Akses langsung dari browser HP tanpa unduh aplikasi untuk absen, cuti, dan slip gaji digital.",
    icon: Smartphone,
  },
  {
    label: "Absensi GPS & selfie",
    description:
      "Validasi radius lokasi kantor atau pabrik dengan foto selfie langsung saat masuk dan pulang.",
    icon: MapPin,
  },
  {
    label: "Prediksi ketidakhadiran AI",
    description:
      "Deteksi dini karyawan dan departemen berisiko tidak hadir lengkap dengan faktor pemicunya.",
    icon: BrainCircuit,
  },
  {
    label: "Jadwal shift & Excel",
    description:
      "Atur grup shift kompleks, toleransi keterlambatan, serta impor atau ekspor rekap Excel instan.",
    icon: FileSpreadsheet,
  },
  {
    label: "Payroll PPh 21 & BPJS",
    description:
      "Hitung PPh 21 TER, PTKP, 5 program BPJS, lembur, dan potongan otomatis hingga file transfer bank.",
    icon: ShieldCheck,
  },
  {
    label: "Cuti, izin & lembur",
    description:
      "Pengajuan digital karyawan terhubung ke alur persetujuan bertingkat dan kuota cuti otomatis.",
    icon: CalendarCheck2,
  },
  {
    label: "Modul & aturan custom",
    description:
      "Sesuaikan komponen tunjangan, denda keterlambatan, laporan, hingga penambahan modul khusus.",
    icon: Lock,
  },
];

export function IntegrationsMatrix() {
  return (
    <section
      id="arsitektur"
      className="scroll-mt-[72px] border-t border-white/[0.08] bg-[#0B162C] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-[640px] text-center">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2rem] leading-[1.08] font-normal tracking-[-0.03em] text-white sm:text-[2.75rem] lg:text-[3rem]">
              Semua proses HR saling terhubung otomatis.
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="rise" delay={0.08}>
            <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-[#B5C2D9]">
              Data yang diisi karyawan di HP langsung mengalir ke rekap absensi,
              persetujuan, payroll, prediksi ketidakhadiran AI, hingga modul
              custom di Portal Admin HR.
            </p>
          </ScrollReveal>
        </div>

        {/* Monetrax Signature Dark Architectural Card Grid */}
        <StaggerGroup
          stagger={0.06}
          delayChildren={0.06}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ECOSYSTEM_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <StaggerItem key={mod.label} y={32} scale={0.96}>
                <div className="flex h-full flex-col justify-between rounded-[8px] border border-[#8DA2C6]/16 bg-[#11203B] p-6 transition-colors duration-150 hover:border-[#8DA2C6]/35 hover:bg-[#142646]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-white/10 bg-white/[0.06] text-[#C4D0E5]">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>

                  <div className="mt-8">
                    <h3 className="text-[16.5px] font-medium tracking-[-0.015em] text-white">
                      {mod.label}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#9FB0CC]">
                      {mod.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <ScrollReveal
          variant="rise"
          delay={0.12}
          className="mt-10 flex justify-center"
        >
          <ActionButton href="#kontak-demo" variant="light" icon="plus">
            Diskusikan kebutuhan modul
          </ActionButton>
        </ScrollReveal>
      </div>
    </section>
  );
}

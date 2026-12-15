import { PreddieLogo } from "@/components/brand/preddie-logo";
import { FOOTER_LINKS } from "@/data/preddie";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0B162C] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <PreddieLogo size="md" inverted />
            <p className="mt-4 max-w-[310px] text-[14px] leading-[1.6] text-[#9FB0CC]">
              Software HRIS Indonesia untuk absensi, shift, cuti, dan payroll,
              dilengkapi prediksi ketidakhadiran AI dan fleksibel disesuaikan
              dengan kebutuhan perusahaan Anda.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#7F92B3] uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-1">
              {FOOTER_LINKS.platform.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center py-1 text-[14px] text-[#C4D0E5] transition-colors duration-150 hover:text-white focus-visible:outline-[#8DA2C6] md:min-h-9"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#7F92B3] uppercase">
              Solusi
            </h3>
            <ul className="mt-4 space-y-1">
              {FOOTER_LINKS.solusi.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center py-1 text-[14px] text-[#C4D0E5] transition-colors duration-150 hover:text-white focus-visible:outline-[#8DA2C6] md:min-h-9"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#7F92B3] uppercase">
              Informasi
            </h3>
            <ul className="mt-4 space-y-1">
              {FOOTER_LINKS.informasi.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center py-1 text-[14px] text-[#C4D0E5] transition-colors duration-150 hover:text-white focus-visible:outline-[#8DA2C6] md:min-h-9"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-center text-[13px] text-[#7F92B3] sm:flex-row sm:text-left">
          <p>© 2026 Preddiee. Semua hak dilindungi.</p>
          <p className="text-balance font-mono text-[12px] sm:text-right">
            HRIS lengkap · Prediksi ketidakhadiran AI · Bisa custom
          </p>
        </div>
      </div>
    </footer>
  );
}

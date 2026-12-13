"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import Magnet from "@/components/Magnet";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { AnimatedSkyBackdrop } from "@/components/visuals/animated-sky-backdrop";

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
}

export function ClosingCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });
  const skyY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-65, 65]
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [scope, setScope] = useState("HRIS + Prediksi AI (Paket lengkap & custom)");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const clearFieldError = (field: keyof FormErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Isi nama lengkap Anda.";
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email =
        "Isi email kerja Anda, misalnya nama@perusahaan.co.id.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email =
        "Gunakan format email yang benar, misalnya nama@perusahaan.co.id.";
    }

    if (!company.trim()) {
      nextErrors.company = "Isi nama perusahaan atau instansi Anda.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const mailtoHref = `mailto:demo@preddiee.id?subject=${encodeURIComponent(
    `Permintaan demo Preddiee — ${company.trim()}`
  )}&body=${encodeURIComponent(
    `Halo tim Preddiee,\n\nSaya ingin menjadwalkan sesi demo dengan rincian berikut:\n- Nama: ${name.trim()}\n- Email kerja: ${email.trim()}\n- Perusahaan/Instansi: ${company.trim()}\n- Paket diminati: ${scope}\n\nTerima kasih.`
  )}`;

  return (
    <section
      ref={sectionRef}
      id="kontak-demo"
      className="relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      <motion.div
        style={{ y: skyY }}
        className="pointer-events-none absolute -inset-x-0 -inset-y-16 z-0 will-change-transform"
      >
        <AnimatedSkyBackdrop variant="cta" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6">
        <ScrollReveal
          variant="blur-rise"
          className="mx-auto max-w-[680px] text-center"
        >
          <h2 className="text-balance text-[2.1rem] leading-[1.1] font-medium tracking-[-0.035em] text-foreground sm:text-[3rem]">
            Coba langsung HRIS yang bisa menyesuaikan tim Anda
          </h2>
          <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-[#1D2847]/85 sm:text-[16.5px]">
            Jadwalkan sesi demo untuk melihat absensi, payroll PPh 21 &amp; BPJS,
            prediksi kehadiran AI, sekaligus diskusi kebutuhan custom perusahaan
            Anda.
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant="scale"
          delay={0.08}
          className="mx-auto mt-10 max-w-[680px] rounded-[28px] bg-white/95 p-6 shadow-[0_26px_60px_-20px_rgba(22,36,86,0.22)] backdrop-blur-md sm:p-8"
        >
          {submitted ? (
            <div className="py-5 text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#d1fae5] text-[#065f46]">
                <CheckCircle2 className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="mt-4 text-[20px] font-medium tracking-[-0.025em] text-foreground">
                Ringkasan demo siap dikirim
              </h3>
              <p className="mx-auto mt-2 max-w-[480px] text-[14.5px] leading-relaxed text-ink-secondary">
                Data untuk{" "}
                <span className="font-medium text-foreground">{name}</span> (
                <span className="font-medium text-foreground">{company}</span> ·{" "}
                <span className="font-medium text-foreground">{scope}</span>)
                sudah disiapkan. Lanjutkan lewat aplikasi email Anda agar tim
                dapat membalas ke{" "}
                <span className="font-medium text-foreground">{email}</span>.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.97]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.9} />
                  <span>Kirim lewat email</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex h-11 items-center rounded-full bg-brand-soft px-5 text-[14px] font-medium text-brand transition-transform active:scale-[0.97]"
                >
                  Ubah data
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-name"
                    className="mb-1.5 block text-[13px] font-medium text-foreground"
                  >
                    Nama lengkap
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "demo-name-error" : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearFieldError("name");
                    }}
                    placeholder="Nanda Pratama"
                    className="h-11 w-full rounded-xl border border-brand/15 bg-[#F8FAFD] px-3.5 text-[14px] text-foreground placeholder:text-ink-muted/70 focus:border-brand focus:bg-white focus:outline-none aria-[invalid=true]:border-[#d43f58] aria-[invalid=true]:bg-[#ffe4e6]/30"
                  />
                  {errors.name && (
                    <p
                      id="demo-name-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-medium text-[#9f1239]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="mb-1.5 block text-[13px] font-medium text-foreground"
                  >
                    Email kerja
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "demo-email-error" : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError("email");
                    }}
                    placeholder="nama@perusahaan.co.id"
                    className="h-11 w-full rounded-xl border border-brand/15 bg-[#F8FAFD] px-3.5 text-[14px] text-foreground placeholder:text-ink-muted/70 focus:border-brand focus:bg-white focus:outline-none aria-[invalid=true]:border-[#d43f58] aria-[invalid=true]:bg-[#ffe4e6]/30"
                  />
                  {errors.email && (
                    <p
                      id="demo-email-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-medium text-[#9f1239]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="demo-company"
                    className="mb-1.5 block text-[13px] font-medium text-foreground"
                  >
                    Perusahaan atau instansi
                  </label>
                  <input
                    id="demo-company"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={
                      errors.company ? "demo-company-error" : undefined
                    }
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      clearFieldError("company");
                    }}
                    placeholder="PT Maju Bersama Nusantara"
                    className="h-11 w-full rounded-xl border border-brand/15 bg-[#F8FAFD] px-3.5 text-[14px] text-foreground placeholder:text-ink-muted/70 focus:border-brand focus:bg-white focus:outline-none aria-[invalid=true]:border-[#d43f58] aria-[invalid=true]:bg-[#ffe4e6]/30"
                  />
                  {errors.company && (
                    <p
                      id="demo-company-error"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-medium text-[#9f1239]"
                    >
                      {errors.company}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="demo-scope"
                    className="mb-1.5 block text-[13px] font-medium text-foreground"
                  >
                    Paket yang diminati
                  </label>
                  <select
                    id="demo-scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="h-11 w-full rounded-xl border border-brand/15 bg-[#F8FAFD] px-3.5 text-[14px] text-foreground focus:border-brand focus:bg-white focus:outline-none"
                  >
                    <option value="HRIS + Prediksi AI (Paket lengkap & custom)">
                      HRIS + Prediksi AI (Paket lengkap &amp; custom)
                    </option>
                    <option value="HRIS Standar (Bisa custom)">
                      HRIS Standar (Bisa custom)
                    </option>
                    <option value="Konsultasi kebutuhan custom HRIS">
                      Konsultasi kebutuhan custom HRIS
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-3 pt-2 sm:flex-row">
                <p className="text-[12.5px] text-ink-muted">
                  Mencakup sesi demo Portal Admin HR dan Portal Karyawan.
                </p>
                <Magnet padding={36} magnetStrength={4} maxOffset={6}>
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-7 text-[14.5px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(22,36,86,0.5)] transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.97] sm:w-auto"
                  >
                    <span>Kirim permintaan demo</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                </Magnet>
              </div>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

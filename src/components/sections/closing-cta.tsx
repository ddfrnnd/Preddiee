"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Check, CheckCircle2, Copy, MessageCircle } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/site";

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
}

interface PlanSelectPayload {
  scope?: string;
  employeeCount?: number;
  workPattern?: string;
}

export function ClosingCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [scope, setScope] = useState(
    "HRIS + Prediksi AI (Paket lengkap & custom)"
  );
  const [teamNote, setTeamNote] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });
  const backdropY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-42, 42]
  );
  const backdropScale = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [1.12, 1.02]
  );

  useEffect(() => {
    const onSelectPlan = (event: Event) => {
      const detail = (event as CustomEvent<string | PlanSelectPayload>).detail;
      if (typeof detail === "string" && detail) {
        setScope(detail);
        setSubmitted(false);
        setCopyError(false);
      } else if (detail && typeof detail === "object") {
        if (detail.scope) setScope(detail.scope);
        if (detail.employeeCount) {
          const patternText = detail.workPattern
            ? ` (${detail.workPattern})`
            : "";
          setTeamNote(
            `~${detail.employeeCount.toLocaleString("id-ID")} karyawan${patternText}`
          );
        }
        setSubmitted(false);
        setCopyError(false);
      }
    };
    window.addEventListener("preddiee:select-plan", onSelectPlan);
    return () =>
      window.removeEventListener("preddiee:select-plan", onSelectPlan);
  }, []);

  const clearFieldError = (field: keyof FormErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const buildSummaryText = (
    nama: string,
    emailKerja: string,
    perusahaan: string,
    paket: string,
    estimasiTim: string
  ) =>
    `Halo tim Preddiee,\n\nSaya ingin menjadwalkan sesi demo HRIS dengan rincian berikut:\n- Nama: ${nama}\n- Email kerja: ${emailKerja}\n- Perusahaan/Instansi: ${perusahaan}\n- Paket diminati: ${paket}${
      estimasiTim ? `\n- Perkiraan tim: ${estimasiTim}` : ""
    }\n\nTerima kasih.`;

  const summaryText = buildSummaryText(
    name.trim(),
    email.trim(),
    company.trim(),
    scope,
    teamNote
  );

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    summaryText
  )}`;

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
    setCopied(false);
    setCopyError(false);
    setSubmitted(true);

    const nextText = buildSummaryText(
      name.trim(),
      trimmedEmail,
      company.trim(),
      scope,
      teamNote
    );
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(nextText)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopySummary = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(summaryText);
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  const fieldBaseClass =
    "min-h-11 w-full rounded-[6px] border border-brand/[0.15] bg-[#F5F7FA] px-3.5 text-[16px] text-foreground placeholder:text-ink-muted/75 transition-[border-color,background-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:border-brand focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-brand/20 aria-[invalid=true]:border-[#C63951] aria-[invalid=true]:bg-[#FDECEF]/50 sm:h-11 sm:text-[14px]";

  return (
    <section
      ref={sectionRef}
      id="kontak-demo"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-[#0B162C] py-20 sm:py-24"
    >
      {/* Monetrax Architectural Dark Glass Facade Backdrop with Scroll Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <motion.div
          style={{ y: backdropY, scale: backdropScale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src="/images/cta-architecture.jpg"
            alt=""
            fill
            quality={80}
            sizes="100vw"
            className="object-cover object-center opacity-45 select-none"
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,22,44,0.72) 0%, rgba(11,22,44,0.62) 50%, rgba(11,22,44,0.92) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[920px] px-4 sm:px-6">
        <div className="mx-auto max-w-[640px] text-center">
          <ScrollReveal variant="mask-rise">
            <h2 className="text-balance text-[2.1rem] leading-[1.08] font-normal tracking-[-0.035em] text-white sm:text-[3rem]">
              Coba langsung HRIS yang bisa menyesuaikan tim Anda.
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="rise" delay={0.08}>
            <p className="mt-4 text-pretty text-[15.5px] leading-[1.6] text-[#C4D0E5] sm:text-[16px]">
              Jadwalkan sesi demo untuk melihat absensi, payroll PPh 21 &amp;
              BPJS, prediksi ketidakhadiran AI, sekaligus diskusi kebutuhan
              custom perusahaan Anda.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal
          variant="scale"
          delay={0.12}
          className="mx-auto mt-10 max-w-[680px] rounded-[8px] border border-white/15 bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.22),0_28px_64px_-20px_rgba(0,0,0,0.45)] sm:p-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, y: 6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] },
                }}
                exit={{
                  opacity: 0,
                  y: -6,
                  transition: { duration: 0.11, ease: [0.4, 0, 1, 1] },
                }}
                className="py-4 text-center"
              >
                <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-[6px] bg-[#E6F4EE] text-[#2F7D5B]">
                  <CheckCircle2 className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-4 text-[20px] font-medium tracking-[-0.02em] text-foreground">
                  Pesan demo siap dikirim ke WhatsApp
                </h3>
                <p className="mx-auto mt-2 max-w-[490px] text-[14.5px] leading-relaxed text-ink-secondary">
                  Rincian untuk{" "}
                  <span className="font-medium text-foreground">{name}</span> (
                  <span className="font-medium text-foreground">{company}</span>{" "}
                  · <span className="font-medium text-foreground">{scope}</span>
                  ) sudah disiapkan untuk WhatsApp{" "}
                  <span className="font-medium text-foreground">
                    {WHATSAPP_DISPLAY}
                  </span>
                  . Jika WhatsApp belum terbuka otomatis, klik tombol di bawah.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-[6px] bg-brand px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.98]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.9} />
                    <span>Buka WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-11 items-center gap-2 rounded-[6px] border border-brand/[0.15] bg-[#F5F7FA] px-4 text-[14px] font-medium text-foreground transition-[background-color,border-color,transform] duration-150 hover:bg-[#EAEFF7] active:scale-[0.98]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-[#2F7D5B]"
                          strokeWidth={2.2}
                        />
                        <span>Pesan tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.9} />
                        <span>Salin pesan</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setCopyError(false);
                    }}
                    className="inline-flex min-h-11 items-center rounded-[6px] px-4 text-[14px] font-medium text-ink-secondary transition-[color,background-color,transform] duration-150 hover:bg-[#F5F7FA] hover:text-foreground active:scale-[0.98]"
                  >
                    Ubah data
                  </button>
                </div>
                {copyError && (
                  <div
                    role="alert"
                    className="mx-auto mt-5 max-w-[520px] rounded-[6px] border border-[#C63951]/25 bg-[#FDECEF]/60 p-3.5 text-left"
                  >
                    <p className="text-[13px] font-medium text-[#8C1E32]">
                      Gagal menyalin otomatis. Salin pesan di bawah secara
                      manual atau klik &ldquo;Buka WhatsApp&rdquo;.
                    </p>
                    <textarea
                      readOnly
                      rows={6}
                      value={summaryText}
                      onFocus={(e) => e.currentTarget.select()}
                      aria-label="Pesan permintaan demo untuk disalin manual"
                      className="mt-2.5 w-full resize-none rounded-[5px] border border-brand/[0.15] bg-white p-2.5 font-mono text-[12px] leading-relaxed text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
                    />
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] },
                }}
                exit={{
                  opacity: 0,
                  y: -6,
                  transition: { duration: 0.11, ease: [0.4, 0, 1, 1] },
                }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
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
                      maxLength={100}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "demo-name-error" : undefined
                      }
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError("name");
                      }}
                      placeholder="Nanda Pratama"
                      className={fieldBaseClass}
                    />
                    {errors.name && (
                      <p
                        id="demo-name-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] font-medium text-[#8C1E32]"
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
                      maxLength={120}
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "demo-email-error" : undefined
                      }
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError("email");
                      }}
                      placeholder="nama@perusahaan.co.id"
                      className={fieldBaseClass}
                    />
                    {errors.email && (
                      <p
                        id="demo-email-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] font-medium text-[#8C1E32]"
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
                      maxLength={120}
                      autoComplete="organization"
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
                      className={fieldBaseClass}
                    />
                    {errors.company && (
                      <p
                        id="demo-company-error"
                        role="alert"
                        className="mt-1.5 text-[12.5px] font-medium text-[#8C1E32]"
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
                      className={fieldBaseClass}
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

                {teamNote && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-brand/[0.12] bg-[#F5F7FA] px-3.5 py-2.5 text-[13px] text-ink-secondary">
                    <span>
                      Perkiraan dari kalkulator:{" "}
                      <strong className="font-medium text-foreground">
                        {teamNote}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setTeamNote("")}
                      className="inline-flex min-h-8 items-center rounded-[4px] px-2 text-[12px] font-medium text-ink-muted transition-colors hover:bg-brand/[0.08] hover:text-foreground"
                    >
                      Hapus
                    </button>
                  </div>
                )}

                <div className="flex flex-col items-center justify-between gap-4 border-t border-brand/[0.11] pt-4 sm:flex-row">
                  <p className="text-[12.5px] text-ink-muted">
                    Pesan demo disiapkan otomatis untuk dikirim ke WhatsApp.
                  </p>
                  <ActionButton
                    type="submit"
                    variant="dark"
                    icon="arrow"
                    className="w-full sm:w-auto"
                  >
                    Lanjutkan ke WhatsApp
                  </ActionButton>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  );
}

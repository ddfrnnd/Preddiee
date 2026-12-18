"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Check, CheckCircle2, Copy, MessageCircle } from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ActionButton } from "@/components/ui/action-button";
import {
  ALLOWED_DEMO_SCOPES,
  sanitizeText,
  validateCompany,
  validateDemoForm,
  validateEmail,
  validateName,
  type DemoFormErrors,
} from "@/lib/demo-form-validation";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/lib/site";

const MIN_FILL_MS = 800;
const SUBMIT_COOLDOWN_MS = 5000;

interface PlanSelectPayload {
  scope?: string;
  employeeCount?: number;
  workPattern?: string;
}

export function ClosingCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const companyInputRef = useRef<HTMLInputElement>(null);
  const formLoadedAtRef = useRef<number>(0);
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [scope, setScope] = useState<string>(ALLOWED_DEMO_SCOPES[0]);
  const [teamNote, setTeamNote] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [cooldownUntil, setCooldownUntil] = useState<number>(0);
  const [cooldownSeconds, setCooldownSeconds] = useState<number>(0);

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
    formLoadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (cooldownUntil <= 0) return;

    const updateRemaining = () => {
      const remainingMs = cooldownUntil - Date.now();
      if (remainingMs <= 0) {
        setCooldownUntil(0);
        setCooldownSeconds(0);
        setErrors((prev) => {
          if (!prev.form) return prev;
          const next = { ...prev };
          delete next.form;
          return next;
        });
      } else {
        setCooldownSeconds(Math.ceil(remainingMs / 1000));
      }
    };

    updateRemaining();
    const timer = window.setInterval(updateRemaining, 500);
    return () => window.clearInterval(timer);
  }, [cooldownUntil]);

  useEffect(() => {
    const isValidScope = (value: string) =>
      (ALLOWED_DEMO_SCOPES as readonly string[]).includes(value);

    const onSelectPlan = (event: Event) => {
      const detail = (event as CustomEvent<string | PlanSelectPayload>).detail;
      if (typeof detail === "string" && isValidScope(detail)) {
        setScope(detail);
        setSubmitted(false);
        setCopyError(false);
      } else if (detail && typeof detail === "object") {
        if (detail.scope && isValidScope(detail.scope)) {
          setScope(detail.scope);
        }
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

  const clearFieldError = (field: keyof DemoFormErrors) => {
    setErrors((prev) => {
      if (!prev[field] && !prev.form) return prev;
      const next = { ...prev };
      delete next[field];
      delete next.form;
      return next;
    });
  };

  const validateFieldOnBlur = (field: "name" | "email" | "company") => {
    const rawValue =
      field === "name" ? name : field === "email" ? email : company;
    if (!rawValue.trim()) return;

    const fieldError =
      field === "name"
        ? validateName(rawValue)
        : field === "email"
          ? validateEmail(rawValue)
          : validateCompany(rawValue);

    setErrors((prev) => {
      if (!fieldError && !prev[field]) return prev;
      const next = { ...prev };
      if (fieldError) {
        next[field] = fieldError;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const buildSummaryText = (
    nama: string,
    emailAktif: string,
    perusahaan: string,
    paket: string,
    estimasiTim: string
  ) =>
    `Halo tim Preddiee,\n\nSaya ingin menjadwalkan sesi demo HRIS dengan rincian berikut:\n- Nama: ${nama}\n- Email: ${emailAktif}\n- Perusahaan/Instansi: ${perusahaan}\n- Paket diminati: ${paket}${
      estimasiTim ? `\n- Perkiraan tim: ${estimasiTim}` : ""
    }\n\nTerima kasih.`;

  const summaryText = buildSummaryText(
    sanitizeText(name),
    sanitizeText(email).toLowerCase(),
    sanitizeText(company),
    scope,
    teamNote
  );

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    summaryText
  )}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Silent drop if hidden honeypot field is filled by automated bots
    if (website.trim().length > 0) {
      return;
    }

    const now = Date.now();
    if (formLoadedAtRef.current > 0 && now - formLoadedAtRef.current < MIN_FILL_MS) {
      setErrors({
        form: "Tunggu sebentar, periksa kembali data Anda lalu coba kirim lagi.",
      });
      return;
    }

    if (cooldownUntil > now) {
      const remaining = Math.ceil((cooldownUntil - now) / 1000);
      setErrors({
        form: `Tunggu ${remaining} detik lagi sebelum mengirim ulang.`,
      });
      return;
    }

    const { errors: nextErrors, sanitized } = validateDemoForm({
      name,
      email,
      company,
      scope,
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else if (nextErrors.company) {
        companyInputRef.current?.focus();
      }
      return;
    }

    setName(sanitized.name);
    setEmail(sanitized.email);
    setCompany(sanitized.company);
    setScope(sanitized.scope);
    setErrors({});
    setCopied(false);
    setCopyError(false);
    setCooldownUntil(now + SUBMIT_COOLDOWN_MS);
    setCooldownSeconds(Math.ceil(SUBMIT_COOLDOWN_MS / 1000));
    setSubmitted(true);

    const nextText = buildSummaryText(
      sanitized.name,
      sanitized.email,
      sanitized.company,
      sanitized.scope,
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
        <m.div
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
        </m.div>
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
          {submitted ? (
            <m.div
              key="submitted"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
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
            </m.div>
          ) : (
            <m.form
              key="form"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
              }}
              onSubmit={handleSubmit}
                noValidate
                className="relative space-y-4"
              >
                {/* Anti-bot honeypot field — hidden from humans & assistive tech */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="demo-website">Situs web</label>
                  <input
                    id="demo-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {errors.form && (
                  <div
                    role="alert"
                    className="rounded-[6px] border border-[#C63951]/25 bg-[#FDECEF]/70 px-3.5 py-2.5 text-[13px] font-medium text-[#8C1E32]"
                  >
                    {errors.form}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="mb-1.5 block text-[13px] font-medium text-foreground"
                    >
                      Nama lengkap
                    </label>
                    <input
                      ref={nameInputRef}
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
                      onBlur={() => validateFieldOnBlur("name")}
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
                      Email aktif (kantor / pribadi)
                    </label>
                    <input
                      ref={emailInputRef}
                      id="demo-email"
                      type="email"
                      inputMode="email"
                      spellCheck={false}
                      autoCapitalize="none"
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
                      onBlur={() => validateFieldOnBlur("email")}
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
                      ref={companyInputRef}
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
                      onBlur={() => validateFieldOnBlur("company")}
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
                      {ALLOWED_DEMO_SCOPES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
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
                    {cooldownSeconds > 0
                      ? `Anda bisa mengirim ulang dalam ${cooldownSeconds} detik.`
                      : "Pesan demo disiapkan otomatis untuk dikirim ke WhatsApp."}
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
            </m.form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { PreddieLogo } from "@/components/brand/preddie-logo";
import { ActionButton } from "@/components/ui/action-button";
import {
  NotFoundIllustration,
  PageErrorIllustration,
} from "@/components/visuals/state-illustrations";

interface StatusStateViewProps {
  variant: "error" | "not-found";
  badge: string;
  title: string;
  description: string;
  digest?: string;
  onRetry?: () => void;
}

export function StatusStateView({
  variant,
  badge,
  title,
  description,
  digest,
  onRetry,
}: StatusStateViewProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-[#F5F7FA] text-foreground">
      {/* Institutional Dark Navy Top Header */}
      <header className="border-b border-white/[0.08] bg-[#0B162C]">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-[5px] pr-2 transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-[#8DA2C6]"
            aria-label="Kembali ke beranda Preddiee"
          >
            <PreddieLogo size="sm" inverted />
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[6px] px-3 text-[13.5px] font-medium text-[#C4D0E5] transition-colors duration-150 hover:bg-white/[0.06] hover:text-white focus-visible:outline-[#8DA2C6]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>Beranda</span>
          </Link>
        </div>
      </header>

      {/* Main Centered Architectural State Card */}
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
        <div className="w-full max-w-[560px] overflow-hidden rounded-[10px] border border-brand/[0.12] bg-white shadow-[0_1px_3px_rgba(11,22,44,0.06),0_24px_56px_-20px_rgba(11,22,44,0.14)]">
          {/* Illustrated Blueprint Top Stage */}
          <div className="flex items-center justify-center border-b border-brand/[0.1] bg-[#F8FAFC] px-4 py-7 sm:px-8 sm:py-9">
            {variant === "error" ? (
              <PageErrorIllustration className="h-auto w-full max-w-[340px]" />
            ) : (
              <NotFoundIllustration className="h-auto w-full max-w-[340px]" />
            )}
          </div>

          {/* Clear Plain-Indonesian Copy + Recovery Actions */}
          <div className="p-6 text-center sm:p-8">
            <span className="inline-flex items-center rounded-[4px] border border-brand/[0.12] bg-[#F5F7FA] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.04em] text-ink-muted uppercase">
              {badge}
            </span>

            <h1 className="mt-4 text-balance text-[1.75rem] leading-[1.12] font-normal tracking-[-0.03em] text-foreground sm:text-[2.15rem]">
              {title}
            </h1>

            <p className="mx-auto mt-3 max-w-[440px] text-pretty text-[14.5px] leading-[1.6] text-ink-secondary sm:text-[15px]">
              {description}
            </p>

            {digest && (
              <p className="mt-4 font-mono text-[11.5px] text-ink-muted">
                Kode referensi: {digest}
              </p>
            )}

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {variant === "error" && onRetry ? (
                <>
                  <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-brand px-5 text-[14px] font-medium text-white shadow-[0_1px_2px_rgba(11,22,44,0.16)] transition-[background-color,transform] duration-150 hover:bg-brand-hover active:scale-[0.98] sm:w-auto"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={1.9} />
                    <span>Muat ulang halaman</span>
                  </button>
                  <ActionButton
                    href="/"
                    variant="outline-light"
                    icon="arrow"
                    className="w-full sm:w-auto"
                  >
                    Kembali ke beranda
                  </ActionButton>
                </>
              ) : (
                <>
                  <ActionButton
                    href="/"
                    variant="dark"
                    icon="arrow"
                    className="w-full sm:w-auto"
                  >
                    Kembali ke beranda
                  </ActionButton>
                  <ActionButton
                    href="/#kontak-demo"
                    variant="outline-light"
                    icon="plus"
                    className="w-full sm:w-auto"
                  >
                    Jadwalkan demo
                  </ActionButton>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-brand/[0.08] py-5 text-center text-[12.5px] text-ink-muted">
        © 2026 Preddiee · HRIS lengkap dengan prediksi ketidakhadiran AI
      </footer>
    </div>
  );
}

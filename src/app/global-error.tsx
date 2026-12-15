"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { PageErrorIllustration } from "@/components/visuals/state-illustrations";
import "./globals.css";

function extractDigest(error: unknown): string | undefined {
  if (
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string" &&
    error.digest.trim()
  ) {
    return error.digest.trim();
  }
  return undefined;
}

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const digest = extractDigest(error);

  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <title>Halaman gagal dimuat | Preddiee</title>
      </head>
      <body className="flex min-h-dvh flex-col bg-[#F5F7FA] text-[#0E1626]">
        <header className="border-b border-white/[0.08] bg-[#0B162C]">
          <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex h-11 items-center text-[16px] font-semibold tracking-[-0.03em] text-white"
            >
              Preddiee
            </Link>
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
          <div className="w-full max-w-[560px] overflow-hidden rounded-[10px] border border-[#142544]/12 bg-white shadow-[0_1px_3px_rgba(11,22,44,0.06),0_24px_56px_-20px_rgba(11,22,44,0.14)]">
            <div className="flex items-center justify-center border-b border-[#142544]/10 bg-[#F8FAFC] px-4 py-7 sm:px-8 sm:py-9">
              <PageErrorIllustration className="h-auto w-full max-w-[340px]" />
            </div>

            <div className="p-6 text-center sm:p-8">
              <span className="inline-flex items-center rounded-[4px] border border-[#142544]/12 bg-[#F5F7FA] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.04em] text-[#56637D] uppercase">
                Kendala sementara
              </span>
              <h1 className="mt-4 text-balance text-[1.75rem] leading-[1.12] font-normal tracking-[-0.03em] text-[#0E1626] sm:text-[2.15rem]">
                Halaman gagal dimuat.
              </h1>
              <p className="mx-auto mt-3 max-w-[440px] text-pretty text-[14.5px] leading-[1.6] text-[#4B5872] sm:text-[15px]">
                Terjadi gangguan tak terduga saat memuat tampilan. Coba muat
                ulang halaman atau kembali ke beranda.
              </p>
              {digest && (
                <p className="mt-4 font-mono text-[11.5px] text-[#56637D]">
                  Kode referensi: {digest}
                </p>
              )}

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => retry()}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-[#142544] px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-[#1D345E] active:scale-[0.98] sm:w-auto"
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={1.9} />
                  <span>Muat ulang halaman</span>
                </button>
                <Link
                  href="/"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-[8px] border border-[#142544]/15 bg-white px-5 text-[14px] font-medium text-[#0E1626] transition-colors duration-150 hover:bg-[#F5F7FA] sm:w-auto"
                >
                  Kembali ke beranda
                </Link>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

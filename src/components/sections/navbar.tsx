"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PreddieLogo } from "@/components/brand/preddie-logo";
import { NAV_ITEMS } from "@/data/preddie";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={cn(
          "mx-auto grid h-[60px] max-w-[1040px] grid-cols-[1fr_auto] items-center rounded-full px-3 pl-5 transition-[background-color,box-shadow,border-color] duration-300 md:grid-cols-[1fr_auto_1fr]",
          scrolled
            ? "border border-brand/10 bg-white/88 shadow-[0_14px_34px_-14px_rgba(22,36,86,0.18)] backdrop-blur-md"
            : "border border-white/45 bg-white/35 backdrop-blur-md"
        )}
      >
        <a
          href="#"
          className="inline-flex h-10 items-center justify-self-start rounded-full pr-2 focus-visible:outline-brand"
          aria-label="Kembali ke bagian atas beranda Preddiee"
        >
          <PreddieLogo size="sm" />
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center justify-self-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-foreground/80 transition-colors duration-150 hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center justify-self-end md:flex">
          <a
            href="#kontak-demo"
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-[13.5px] font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97]",
              scrolled
                ? "bg-brand text-white hover:bg-brand-hover"
                : "bg-white text-foreground hover:bg-white/90"
            )}
          >
            <span>Jadwalkan demo</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-full bg-white text-foreground transition-transform duration-150 active:scale-[0.95] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.8} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.8} />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto mt-2 max-w-[1040px] origin-top rounded-3xl border border-brand/10 bg-white/95 p-4 shadow-[0_24px_50px_-16px_rgba(22,36,86,0.2)] backdrop-blur-lg md:hidden"
          >
            <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-[15px] font-medium text-foreground transition-colors hover:bg-brand-soft hover:text-brand"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#kontak-demo"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-brand px-5 text-sm font-medium text-white transition-transform active:scale-[0.97]"
              >
                <span>Jadwalkan demo</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

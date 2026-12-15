"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { PreddieLogo } from "@/components/brand/preddie-logo";
import { ActionButton } from "@/components/ui/action-button";
import { NAV_ITEMS } from "@/data/preddie";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace(/^#/, ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-26% 0px -58% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));

    const resetAtTop = () => {
      if (window.scrollY < 260) {
        setActiveHref("");
      }
    };
    window.addEventListener("scroll", resetAtTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", resetAtTop);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-200",
        scrolled
          ? "border-white/[0.1] bg-[#0B162C]/96 shadow-[0_8px_28px_-14px_rgba(0,0,0,0.5)] backdrop-blur-md"
          : "border-white/[0.08] bg-[#0B162C]/88 backdrop-blur-md"
      )}
    >
      <div className="mx-auto grid h-[72px] max-w-[1200px] grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#"
          className="inline-flex h-10 items-center justify-self-start rounded-[5px] pr-2 transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-[#8DA2C6]"
          aria-label="Kembali ke bagian atas beranda Preddiee"
        >
          <PreddieLogo size="sm" inverted />
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center justify-self-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-[5px] px-3.5 text-[13.5px] font-normal transition-[color,background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-[#8DA2C6]",
                  isActive
                    ? "bg-white/[0.12] text-white"
                    : "text-[#C4D0E5] hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center justify-self-end md:flex">
          <ActionButton
            href="#kontak-demo"
            variant="light"
            icon="plus"
            size="sm"
          >
            Jadwalkan demo
          </ActionButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-[6px] border border-white/15 bg-white/[0.07] text-white transition-[background-color,transform] duration-150 hover:bg-white/[0.12] active:scale-[0.96] focus-visible:outline-[#8DA2C6] md:hidden"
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
            initial={{ opacity: 0, y: -6 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
            }}
            exit={{
              opacity: 0,
              y: -6,
              transition: { duration: 0.12, ease: [0.4, 0, 1, 1] },
            }}
            className="border-t border-white/[0.08] bg-[#0E1C36] px-4 py-4 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.55)] sm:px-6 md:hidden"
          >
            <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "rounded-[6px] px-3.5 py-3 text-[15px] font-normal transition-[background-color,color,transform] duration-150 active:scale-[0.98]",
                      isActive
                        ? "bg-white/[0.12] text-white"
                        : "text-[#C4D0E5] hover:bg-white/[0.06] hover:text-white"
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="mt-3 pt-3 border-t border-white/[0.08]">
                <ActionButton
                  href="#kontak-demo"
                  onClick={() => setMobileOpen(false)}
                  variant="light"
                  icon="plus"
                  fullWidth
                >
                  Jadwalkan demo
                </ActionButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

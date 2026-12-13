"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface AnimatedSkyBackdropProps {
  variant?: "hero" | "card" | "cta";
  priority?: boolean;
  className?: string;
}

export function AnimatedSkyBackdrop({
  variant = "hero",
  priority = false,
  className,
}: AnimatedSkyBackdropProps) {
  const isCard = variant === "card";

  const overlayGradient =
    variant === "hero"
      ? "linear-gradient(180deg, rgba(22,36,86,0.05) 0%, rgba(246,248,250,0) 36%, rgba(246,248,250,0.42) 78%, #F6F8FA 99%)"
      : variant === "cta"
        ? "linear-gradient(180deg, #F6F8FA 0%, rgba(246,248,250,0.18) 24%, rgba(246,248,250,0.22) 76%, #F6F8FA 100%)"
        : "linear-gradient(180deg, rgba(22,36,86,0.08) 0%, rgba(22,36,86,0.01) 44%, rgba(246,248,250,0.24) 100%)";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden bg-[#9EC9EF]",
        className
      )}
    >
      {/* Layer 1: Seamless Panoramic Airy Sky & Far Cumulus Clouds */}
      <div
        className={cn(
          "absolute inset-y-0 left-0 flex h-full w-max will-change-transform",
          isCard ? "animate-preddie-sky-far-card" : "animate-preddie-sky-far"
        )}
      >
        <Image
          src="/images/hero-sky-loop.jpg"
          alt=""
          width={2240}
          height={1200}
          unoptimized
          priority={priority}
          className="h-full w-auto max-w-none shrink-0 select-none"
        />
        <Image
          src="/images/hero-sky-loop.jpg"
          alt=""
          width={2240}
          height={1200}
          unoptimized
          priority={priority}
          className="h-full w-auto max-w-none shrink-0 select-none"
        />
      </div>

      {/* Layer 2: Faster Foreground Volumetric Sunlit Cloud Layer (Parallax Wind Depth) */}
      <div className="animate-preddie-cloud-float absolute inset-0">
        <div
          className={cn(
            "absolute inset-y-0 left-0 flex h-full w-max opacity-60 will-change-transform",
            isCard
              ? "animate-preddie-sky-near-card"
              : "animate-preddie-sky-near"
          )}
        >
          <Image
            src="/images/cloud-wisp-loop.webp"
            alt=""
            width={2240}
            height={1200}
            unoptimized
            priority={priority}
            className="h-full w-auto max-w-none shrink-0 select-none"
          />
          <Image
            src="/images/cloud-wisp-loop.webp"
            alt=""
            width={2240}
            height={1200}
            unoptimized
            priority={priority}
            className="h-full w-auto max-w-none shrink-0 select-none"
          />
        </div>
      </div>

      {/* Layer 3: Seamless Surface & Readability Gradient */}
      <div
        className="absolute inset-0"
        style={{ background: overlayGradient }}
      />
    </div>
  );
}

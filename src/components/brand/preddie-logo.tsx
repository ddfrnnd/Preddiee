import Image from "next/image";
import { cn } from "@/lib/utils";

interface PreddieLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}

export function PreddieLogo({
  className,
  showWordmark = true,
  size = "md",
  inverted = false,
}: PreddieLogoProps) {
  const imgSize = size === "sm" ? 24 : size === "lg" ? 40 : 30;
  const textSize =
    size === "sm"
      ? "text-[15px]"
      : size === "lg"
        ? "text-[22px]"
        : "text-[18px]";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 leading-none select-none",
        className
      )}
    >
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-xl",
          size === "lg"
            ? "h-12 w-12 bg-white shadow-[0_10px_24px_-12px_rgba(22,36,86,0.28)]"
            : ""
        )}
      >
        <Image
          src="/logo-preddie.png"
          alt="Logo Preddiee"
          width={imgSize}
          height={imgSize}
          unoptimized
          className={cn(
            "block object-contain",
            inverted ? "brightness-0 invert" : ""
          )}
          style={{ width: imgSize, height: "auto" }}
          priority={size !== "lg"}
        />
      </span>
      {showWordmark && (
        <span
          className={cn(
            "leading-none font-semibold tracking-[-0.03em]",
            textSize,
            inverted ? "text-white" : "text-foreground"
          )}
        >
          Preddiee
        </span>
      )}
    </span>
  );
}

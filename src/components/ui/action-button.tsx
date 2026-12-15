"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type ActionButtonVariant = "light" | "dark" | "ghost-dark" | "outline-light";
type ActionButtonIcon = "plus" | "arrow";

interface ActionButtonBaseProps {
  children: ReactNode;
  variant?: ActionButtonVariant;
  icon?: ActionButtonIcon;
  size?: "sm" | "md";
  fullWidth?: boolean;
  className?: string;
}

type ActionButtonAsLink = ActionButtonBaseProps & {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type ActionButtonAsButton = ActionButtonBaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
};

export type ActionButtonProps = ActionButtonAsLink | ActionButtonAsButton;

export function ActionButton({
  children,
  variant = "light",
  icon = "plus",
  size = "md",
  fullWidth = false,
  className,
  ...rest
}: ActionButtonProps) {
  const Icon = icon === "arrow" ? ArrowUpRight : Plus;

  const containerStyles = cn(
    "group inline-flex items-center justify-between gap-3 rounded-[8px] font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]",
    size === "sm"
      ? "h-10 pl-3.5 pr-1 text-[13.5px]"
      : "h-11 pl-4 pr-1 text-[14px]",
    fullWidth && "w-full",
    variant === "light" &&
      "bg-white text-foreground hover:bg-[#F3F6FB] shadow-[0_1px_2px_rgba(11,22,44,0.12)] focus-visible:outline-[#8DA2C6]",
    variant === "dark" &&
      "bg-brand text-white hover:bg-brand-hover shadow-[0_1px_2px_rgba(11,22,44,0.16)]",
    variant === "ghost-dark" &&
      "border border-white/22 bg-[#142544]/70 text-white backdrop-blur-sm hover:border-white/38 hover:bg-[#193058]/85 focus-visible:outline-[#8DA2C6]",
    variant === "outline-light" &&
      "border border-brand/[0.15] bg-white text-foreground hover:border-brand/[0.28] hover:bg-[#F5F7FA]",
    className
  );

  const badgeStyles = cn(
    "inline-flex shrink-0 items-center justify-center rounded-[4px] transition-transform duration-150",
    size === "sm" ? "h-8 w-8" : "h-9 w-9",
    variant === "light" && "bg-brand text-white",
    variant === "dark" && "bg-white text-brand",
    variant === "ghost-dark" && "bg-white text-brand",
    variant === "outline-light" && "bg-brand text-white"
  );

  const content = (
    <>
      <span className="truncate">{children}</span>
      <span className={badgeStyles} aria-hidden="true">
        <Icon
          className={cn(
            "h-4 w-4 transition-transform duration-150",
            icon === "plus"
              ? "group-hover:rotate-90"
              : "group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
          )}
          strokeWidth={1.9}
        />
      </span>
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    return (
      <a href={rest.href} onClick={rest.onClick} className={containerStyles}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      disabled={rest.disabled}
      className={containerStyles}
    >
      {content}
    </button>
  );
}

"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Transition,
  type Variants,
} from "motion/react";
import { cn } from "@/lib/utils";

/** Crisp architectural deceleration curve for editorial scroll entrances */
export const EASE_EDITORIAL: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const SPRING_SMOOTH: Transition = {
  duration: 0.68,
  ease: EASE_EDITORIAL,
};

export const VIEWPORT_REVEAL = {
  once: true,
  amount: "some" as const,
  margin: "0px 0px -88px 0px",
};

export type RevealVariant =
  | "rise"
  | "mask-rise"
  | "blur-rise"
  | "scale"
  | "slide-left"
  | "slide-right"
  | "corner-tl"
  | "corner-bl"
  | "corner-tr"
  | "corner-br";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

const INITIAL_MAP = {
  rise: { opacity: 0, y: 36 },
  "mask-rise": {
    opacity: 0,
    y: 28,
    clipPath: "inset(-10% -4% 100% -4%)",
  },
  "blur-rise": { opacity: 0, y: 30, filter: "blur(4px)" },
  scale: { opacity: 0, y: 40, scale: 0.955 },
  "slide-left": { opacity: 0, x: -32, y: 14 },
  "slide-right": { opacity: 0, x: 32, y: 14 },
  "corner-tl": { opacity: 0, x: -24, y: -16, scale: 0.97 },
  "corner-bl": { opacity: 0, x: -24, y: 20, scale: 0.97 },
  "corner-tr": { opacity: 0, x: 24, y: -16, scale: 0.97 },
  "corner-br": { opacity: 0, x: 24, y: 20, scale: 0.97 },
};

const VISIBLE_MAP = {
  rise: { opacity: 1, y: 0 },
  "mask-rise": {
    opacity: 1,
    y: 0,
    clipPath: "inset(-10% -4% -18% -4%)",
  },
  "blur-rise": { opacity: 1, y: 0, filter: "blur(0px)" },
  scale: { opacity: 1, y: 0, scale: 1 },
  "slide-left": { opacity: 1, x: 0, y: 0 },
  "slide-right": { opacity: 1, x: 0, y: 0 },
  "corner-tl": { opacity: 1, x: 0, y: 0, scale: 1 },
  "corner-bl": { opacity: 1, x: 0, y: 0, scale: 1 },
  "corner-tr": { opacity: 1, x: 0, y: 0, scale: 1 },
  "corner-br": { opacity: 1, x: 0, y: 0, scale: 1 },
};

export function ScrollReveal({
  children,
  variant = "rise",
  delay = 0,
  duration = 0.68,
  once = true,
  className,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : INITIAL_MAP[variant]}
      whileInView={VISIBLE_MAP[variant]}
      viewport={{ once, amount: "some", margin: "0px 0px -88px 0px" }}
      transition={{
        duration: prefersReduced ? 0 : duration,
        ease: EASE_EDITORIAL,
        delay: prefersReduced ? 0 : delay,
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

interface ScrollLineProps {
  className?: string;
  delay?: number;
}

/** Architectural hairline that draws cleanly from left to right on scroll */
export function ScrollLine({ className, delay = 0 }: ScrollLineProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReduced ? false : { scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT_REVEAL}
      transition={{
        duration: prefersReduced ? 0 : 0.78,
        ease: EASE_EDITORIAL,
        delay: prefersReduced ? 0 : delay,
      }}
      className={cn("h-px w-full origin-left will-change-transform", className)}
    />
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  once?: boolean;
}

export function StaggerGroup({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.05,
  once = true,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReduced ? 0 : stagger,
        delayChildren: prefersReduced ? 0 : delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once, amount: "some", margin: "0px 0px -88px 0px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  className,
  y = 32,
  x = 0,
  scale = 0.97,
  duration = 0.62,
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  const itemVariants: Variants = {
    hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y, x, scale },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: prefersReduced ? 0 : duration,
        ease: EASE_EDITORIAL,
      },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      className={cn("h-full will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

interface ScrollParallaxProps {
  children: ReactNode;
  offsetY?: [number, number];
  scaleRange?: [number, number];
  rotateRange?: [number, number];
  className?: string;
}

export function ScrollParallax({
  children,
  offsetY = [32, -32],
  scaleRange,
  rotateRange,
  className,
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.32,
  });

  const y = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [0, 0] : offsetY
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReduced || !scaleRange
      ? [1, 1, 1]
      : [scaleRange[0], 1, scaleRange[1]]
  );
  const rotate = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced || !rotateRange ? [0, 0] : rotateRange
  );

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ y, scale, rotate }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxImageFrameProps {
  children: ReactNode;
  className?: string;
  offsetY?: [number, number];
  scaleRange?: [number, number];
}

/** Editorial curtain-revealed frame with continuous scroll-linked depth parallax */
export function ParallaxImageFrame({
  children,
  className,
  offsetY = [-28, 28],
  scaleRange = [1.12, 1.02],
}: ParallaxImageFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const y = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [0, 0] : offsetY
  );
  const scale = useTransform(
    smoothProgress,
    [0, 1],
    prefersReduced ? [1, 1] : scaleRange
  );

  return (
    <motion.div
      ref={ref}
      initial={
        prefersReduced
          ? false
          : { opacity: 0.35, clipPath: "inset(14% 0% 0% 0% round 8px)" }
      }
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 8px)" }}
      viewport={VIEWPORT_REVEAL}
      transition={{
        duration: prefersReduced ? 0 : 0.85,
        ease: EASE_EDITORIAL,
      }}
      className={cn("relative overflow-hidden", className)}
    >
      <motion.div
        style={{ y, scale }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#3B66B0] via-[#7EA2E0] to-[#C2D8FA] shadow-[0_0_10px_rgba(126,162,224,0.45)]"
    />
  );
}

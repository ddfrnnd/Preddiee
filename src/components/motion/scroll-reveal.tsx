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

export const SPRING_SMOOTH: Transition = {
  type: "spring",
  stiffness: 185,
  damping: 26,
  mass: 0.72,
};

export type RevealVariant =
  | "rise"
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
  once?: boolean;
  className?: string;
}

const INITIAL_MAP = {
  rise: { opacity: 0, y: 20, scale: 0.97 },
  "blur-rise": { opacity: 0, y: 18, scale: 0.97, filter: "blur(4px)" },
  scale: { opacity: 0, y: 24, scale: 0.96 },
  "slide-left": { opacity: 0, x: -24, scale: 0.98 },
  "slide-right": { opacity: 0, x: 24, scale: 0.98 },
  "corner-tl": { opacity: 0, x: -20, y: -14, scale: 0.97 },
  "corner-bl": { opacity: 0, x: -20, y: 16, scale: 0.97 },
  "corner-tr": { opacity: 0, x: 20, y: -14, scale: 0.97 },
  "corner-br": { opacity: 0, x: 20, y: 16, scale: 0.97 },
};

const VISIBLE_MAP = {
  rise: { opacity: 1, y: 0, scale: 1 },
  "blur-rise": { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  scale: { opacity: 1, y: 0, scale: 1 },
  "slide-left": { opacity: 1, x: 0, scale: 1 },
  "slide-right": { opacity: 1, x: 0, scale: 1 },
  "corner-tl": { opacity: 1, x: 0, y: 0, scale: 1 },
  "corner-bl": { opacity: 1, x: 0, y: 0, scale: 1 },
  "corner-tr": { opacity: 1, x: 0, y: 0, scale: 1 },
  "corner-br": { opacity: 1, x: 0, y: 0, scale: 1 },
};

export function ScrollReveal({
  children,
  variant = "rise",
  delay = 0,
  once = true,
  className,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : INITIAL_MAP[variant]}
      whileInView={VISIBLE_MAP[variant]}
      viewport={{ once, amount: "some", margin: "0px 0px -48px 0px" }}
      transition={{
        ...SPRING_SMOOTH,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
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
  stagger = 0.04,
  delayChildren = 0.02,
  once = true,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial={prefersReduced ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once, amount: "some", margin: "0px 0px -48px 0px" }}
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
}

export function StaggerItem({
  children,
  className,
  y = 20,
  x = 0,
  scale = 0.97,
}: StaggerItemProps) {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y, x, scale },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: SPRING_SMOOTH,
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      className={cn("h-full", className)}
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
  offsetY = [46, -46],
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
    stiffness: 110,
    damping: 24,
    mass: 0.35,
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
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#8DA2C6]"
    />
  );
}

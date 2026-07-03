"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StickySectionProps {
  id?: string;
  /** Stacking order — later sections must have a higher value. */
  zIndex: number;
  className?: string;
  children: ReactNode;
}

/**
 * Full-viewport sticky section that "recedes" (scales down + fades + lifts)
 * as the next section scrolls over it. Combined with a translucent glass
 * background on each section, this produces a visible blurred transition
 * where you can see the previous page sitting behind the current one.
 */
export function StickySection({
  id,
  zIndex,
  className,
  children,
}: StickySectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Hold full presence for the first chunk (clearly visible behind the glass
  // of the panel sliding over), then recede: fade + lift + subtle scale.
  const opacity = useTransform(scrollYProgress, [0, 0.4, 1], [1, 1, 0.15]);
  const scale = useTransform(scrollYProgress, [0, 0.4, 1], [1, 1, 0.97]);
  const y = useTransform(scrollYProgress, [0, 0.4, 1], [0, 0, -50]);

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ opacity, scale, y, zIndex }}
      className={cn(
        "sticky top-0 flex min-h-screen flex-col justify-center",
        className
      )}
    >
      {children}
    </motion.section>
  );
}

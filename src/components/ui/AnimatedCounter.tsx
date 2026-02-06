"use client";

// =============================================================================
// ANIMATED COUNTER COMPONENT
// Contatore animato che conta da 0 al valore target
// =============================================================================

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedCounterProps {
  /** Valore target del contatore */
  value: number;
  /** Suffisso dopo il numero (es. "+", "%") */
  suffix?: string;
  /** Durata dell'animazione in millisecondi */
  duration?: number;
  /** Classe CSS aggiuntiva */
  className?: string;
}

/**
 * Contatore animato che si attiva quando entra nel viewport.
 * Conta da 0 al valore target con animazione fluida.
 */
export default function AnimatedCounter({
  value,
  suffix = "",
  duration = 2000,
  className = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function per animazione fluida
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, value, duration]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {count}
      {suffix}
    </motion.span>
  );
}

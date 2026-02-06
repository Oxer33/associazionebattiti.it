"use client";

// =============================================================================
// SCROLL REVEAL COMPONENT
// Animazione di comparsa al scroll usando Framer Motion
// =============================================================================

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  /** Direzione di entrata dell'animazione */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Ritardo dell'animazione in secondi */
  delay?: number;
  /** Durata dell'animazione in secondi */
  duration?: number;
  /** Classe CSS aggiuntiva */
  className?: string;
}

/**
 * Componente wrapper che anima i figli quando entrano nel viewport.
 * Usa IntersectionObserver internamente tramite Framer Motion.
 */
export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  className = "",
}: ScrollRevealProps) {
  // Calcola lo spostamento iniziale in base alla direzione
  const getInitial = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: 40 };
      case "down":
        return { opacity: 0, y: -40 };
      case "left":
        return { opacity: 0, x: -40 };
      case "right":
        return { opacity: 0, x: 40 };
      case "none":
        return { opacity: 0 };
    }
  };

  const variants: Variants = {
    hidden: getInitial(),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

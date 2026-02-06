// =============================================================================
// UTILITY FUNCTIONS - Associazione Battiti
// Funzioni di utilità condivise in tutto il progetto
// =============================================================================

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina classi CSS con supporto per condizionali e merge di Tailwind
 * Evita conflitti tra classi Tailwind duplicate
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

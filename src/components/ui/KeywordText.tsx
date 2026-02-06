"use client";

// =============================================================================
// KEYWORD TEXT COMPONENT
// Wrappa automaticamente le parole chiave in <em> con stile corsivo
// =============================================================================

import React from "react";
import { KEYWORDS } from "@/lib/keywords";

interface KeywordTextProps {
  /** Il testo in cui cercare le keyword */
  text: string;
  /** Classe CSS aggiuntiva per il wrapper */
  className?: string;
}

/**
 * Componente che evidenzia automaticamente le parole chiave in corsivo.
 * Scansiona il testo e wrappa le keyword trovate in <em> con stile personalizzato.
 */
export default function KeywordText({ text, className = "" }: KeywordTextProps) {
  // Crea un pattern regex con tutte le keyword (case-insensitive)
  const pattern = KEYWORDS
    .sort((a, b) => b.length - a.length) // Ordina per lunghezza (match più lunghi prima)
    .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) // Escape regex chars
    .join("|");

  const regex = new RegExp(`(${pattern})`, "gi");

  // Split il testo e wrappa le keyword
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        // Controlla se questa parte è una keyword
        const isKw = KEYWORDS.some(
          (kw) => kw.toLowerCase() === part.toLowerCase()
        );

        if (isKw) {
          return (
            <em
              key={index}
              className="italic text-battiti-600 font-medium not-italic"
              style={{ fontStyle: "italic" }}
            >
              {part}
            </em>
          );
        }

        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
}

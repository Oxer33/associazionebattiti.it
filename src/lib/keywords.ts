// =============================================================================
// KEYWORDS IN CORSIVO - Associazione Battiti
// Array di parole chiave da evidenziare automaticamente in corsivo
// nel testo del sito. Usato dal componente KeywordText.
// =============================================================================

/**
 * Lista di parole chiave che verranno automaticamente stilizzate in corsivo
 * con il colore del brand quando appaiono nei testi del sito.
 * 
 * Categorie:
 * - Termini medici / scientifici
 * - Valori dell'associazione
 * - Reparti ospedalieri
 * - Concetti chiave
 */
export const KEYWORDS: string[] = [
  // --- Termini medici ---
  "cardiopatie congenite",
  "cardiopatia congenita",
  "cardiologia pediatrica",
  "cardiochirurgia pediatrica",
  "cardiopatici congeniti",
  "malformazioni cardiache",
  "peer counselor",
  "GUCH",
  "Grown Up Congenital Heart",

  // --- Valori e concetti ---
  "sostegno",
  "supporto emotivo",
  "solidarietà",
  "sensibilizzazione",
  "qualità della vita",
  "consapevolezza",
  "volontari",
  "famiglie",
  "speranza",
  "coraggio",
  "resilienza",

  // --- Luoghi e istituzioni ---
  "Ospedale Monaldi",
  "Monaldi",
  "AICCA",

  // --- Azioni chiave ---
  "donazione",
  "donazioni",
  "battito",
  "battiti",
];

/**
 * Controlla se una parola è una keyword da evidenziare
 * @param word - La parola da controllare
 * @returns true se la parola è una keyword
 */
export function isKeyword(word: string): boolean {
  const lowerWord = word.toLowerCase();
  return KEYWORDS.some(
    (keyword) => lowerWord === keyword.toLowerCase()
  );
}

// =============================================================================
// HOMEPAGE - Associazione Battiti
// Pagina principale ultra-moderna con tutte le sezioni
// =============================================================================

import HeroSection from "@/components/home/HeroSection";
import MissionSection from "@/components/home/MissionSection";
import StatsSection from "@/components/home/StatsSection";
import ActionsSection from "@/components/home/ActionsSection";
import NewsSection from "@/components/home/NewsSection";

export default function HomePage() {
  return (
    <>
      {/* Hero full-screen con immagine HD */}
      <HeroSection />

      {/* Sezione missione: split-screen foto + testo */}
      <MissionSection />

      {/* Contatori animati */}
      <StatsSection />

      {/* 3 azioni principali: Sostieni, Chiedi aiuto, Volontario */}
      <ActionsSection />

      {/* Ultime notizie */}
      <NewsSection />
    </>
  );
}

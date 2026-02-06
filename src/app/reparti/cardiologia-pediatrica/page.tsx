"use client";

// =============================================================================
// CARDIOLOGIA PEDIATRICA PAGE
// Pagina reparto con informazioni dettagliate
// =============================================================================

import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KeywordText from "@/components/ui/KeywordText";

export default function CardiologiaPediatricaPage() {
  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-battiti-50 to-white">
        <div className="container-custom">
          <ScrollReveal>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-battiti-600 text-sm font-medium mb-6 hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Torna alla home
            </Link>
            <span className="block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6 w-fit">
              I Reparti
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="heading-gradient">Cardiologia</span> Pediatrica
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl">
              <KeywordText text="Il reparto di Cardiologia Pediatrica dell'Ospedale Monaldi di Napoli è un centro di eccellenza per la diagnosi e il trattamento delle cardiopatie congenite in età pediatrica." />
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* --- CONTENT --- */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal direction="left">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=800&q=80"
                  alt="Reparto di Cardiologia Pediatrica"
                  width={800}
                  height={600}
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold text-gray-900">
                  Un centro di eccellenza
                </h2>
                <div className="text-gray-600 leading-relaxed space-y-4">
                  <p>
                    <KeywordText text="Il reparto di Cardiologia Pediatrica si occupa della diagnosi, del monitoraggio e del trattamento delle cardiopatie congenite nei bambini, dalla fase prenatale fino all'adolescenza." />
                  </p>
                  <p>
                    <KeywordText text="Il team è composto da cardiologi pediatrici esperti, infermieri specializzati e personale dedicato, che lavorano insieme per offrire le migliori cure possibili ai piccoli pazienti e alle loro famiglie." />
                  </p>
                  <p>
                    <KeywordText text="L'Associazione Battiti collabora strettamente con il reparto per offrire supporto emotivo e pratico ai pazienti e alle famiglie durante il percorso di cura." />
                  </p>
                </div>
                <Link href="/contatti" className="btn-primary">
                  Contattaci per informazioni
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

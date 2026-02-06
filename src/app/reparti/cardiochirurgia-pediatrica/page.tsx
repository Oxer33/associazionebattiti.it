"use client";

// =============================================================================
// CARDIOCHIRURGIA PEDIATRICA PAGE
// =============================================================================

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KeywordText from "@/components/ui/KeywordText";

export default function CardiochirurgiaPediatricaPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-battiti-50 to-white">
        <div className="container-custom">
          <ScrollReveal>
            <Link href="/" className="inline-flex items-center gap-2 text-battiti-600 text-sm font-medium mb-6 hover:gap-3 transition-all">
              <ArrowLeft className="w-4 h-4" />
              Torna alla home
            </Link>
            <span className="block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6 w-fit">
              I Reparti
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="heading-gradient">Cardiochirurgia</span> Pediatrica
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl">
              <KeywordText text="Il reparto di Cardiochirurgia Pediatrica dell'Ospedale Monaldi è un centro di riferimento per gli interventi chirurgici sulle cardiopatie congenite nei bambini." />
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal direction="left">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80"
                  alt="Reparto di Cardiochirurgia Pediatrica"
                  width={800}
                  height={600}
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold text-gray-900">
                  Chirurgia d&apos;eccellenza
                </h2>
                <div className="text-gray-600 leading-relaxed space-y-4">
                  <p>
                    <KeywordText text="Il reparto esegue interventi di cardiochirurgia pediatrica di alta complessità, utilizzando le tecniche più avanzate e minimamente invasive per garantire i migliori risultati possibili." />
                  </p>
                  <p>
                    <KeywordText text="I cardiochirurghi pediatrici lavorano in stretta collaborazione con il team di cardiologia per offrire un percorso di cura completo e personalizzato per ogni paziente." />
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

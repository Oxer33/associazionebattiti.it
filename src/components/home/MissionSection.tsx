"use client";

// =============================================================================
// MISSION SECTION - Homepage
// Split-screen: foto grande a sinistra, testo a destra
// =============================================================================

import Image from "next/image";
import Link from "next/link";
import { Heart, Users, Stethoscope } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KeywordText from "@/components/ui/KeywordText";

export default function MissionSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* --- IMMAGINE A SINISTRA --- */}
          <ScrollReveal direction="left">
            <div className="relative">
              {/* Immagine principale */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&q=80"
                  alt="Team di medici e volontari dell'Associazione Battiti"
                  width={800}
                  height={600}
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Floating card decorativa */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-[200px]">
                <Heart
                  className="w-8 h-8 text-battiti-500 mb-2"
                  fill="currentColor"
                />
                <p className="font-display font-bold text-2xl text-gray-900">
                  Dal 2024
                </p>
                <p className="text-gray-500 text-sm">Al fianco delle famiglie</p>
              </div>
            </div>
          </ScrollReveal>

          {/* --- TESTO A DESTRA --- */}
          <ScrollReveal direction="right">
            <div>
              {/* Label */}
              <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-50 text-battiti-600 text-sm font-semibold mb-6">
                Per un cuore più forte
              </span>

              {/* Titolo */}
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Un cuore di{" "}
                <span className="heading-gradient">sostegno</span> per chi
                affronta le cardiopatie
              </h2>

              {/* Descrizione con keyword in corsivo */}
              <div className="text-gray-600 text-lg leading-relaxed space-y-4 mb-8">
                <p>
                  <KeywordText text="Associazione Battiti è al fianco di chi nasce e convive con le cardiopatie congenite, offrendo sostegno e supporto sia ai pazienti sia alle famiglie per la vita a casa ed in reparto in stretta collaborazione con l'Ospedale Monaldi di Napoli." />
                </p>
                <p>
                  <KeywordText text="Ogni giorno, dedichiamo le nostre azioni a migliorare la qualità della vita dei pazienti, con un approccio umano e innovativo. Insieme, rendiamo ogni battito un passo in più verso un futuro più sano e sereno." />
                </p>
              </div>

              {/* Feature list */}
              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: Heart,
                    text: "Supporto alle persone con cardiopatie congenite",
                  },
                  {
                    icon: Stethoscope,
                    text: "Collaborazione con i reparti ospedalieri",
                  },
                  {
                    icon: Users,
                    text: "Una rete di esperti e volontari",
                  },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-battiti-50 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-battiti-500" />
                    </div>
                    <span className="text-gray-700 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <Link href="/chi-siamo" className="btn-primary">
                Scopri la nostra storia
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

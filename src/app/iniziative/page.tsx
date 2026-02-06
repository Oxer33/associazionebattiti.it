"use client";

// =============================================================================
// INIZIATIVE PAGE - Associazione Battiti
// Cards con glassmorphism, icone moderne, accordion
// =============================================================================

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Calendar, Users, Megaphone, Gift, BookOpen, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

// --- INIZIATIVE DATA ---
const INIZIATIVE = [
  {
    icon: Heart,
    title: "Sostegno ai Pazienti",
    description: "Supporto emotivo e pratico per chi convive con le cardiopatie congenite, dall'infanzia all'età adulta.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    color: "from-battiti-500 to-rosa-500",
  },
  {
    icon: Users,
    title: "Peer Counseling",
    description: "Accompagnamento da parte di persone che hanno vissuto esperienze simili, per un sostegno autentico e comprensivo.",
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&q=80",
    color: "from-rosa-500 to-terracotta-400",
  },
  {
    icon: Calendar,
    title: "Eventi e Incontri",
    description: "Organizziamo eventi di sensibilizzazione, incontri formativi e momenti di aggregazione per pazienti e famiglie.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&q=80",
    color: "from-terracotta-400 to-terracotta-600",
  },
  {
    icon: Megaphone,
    title: "Sensibilizzazione",
    description: "Campagne di informazione e sensibilizzazione sulle cardiopatie congenite per la comunità.",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&q=80",
    color: "from-battiti-600 to-battiti-800",
  },
  {
    icon: Gift,
    title: "Raccolta Fondi",
    description: "Iniziative di fundraising per finanziare progetti, acquistare attrezzature e supportare le famiglie in difficoltà.",
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600&q=80",
    color: "from-rosa-400 to-battiti-500",
  },
  {
    icon: BookOpen,
    title: "Formazione",
    description: "Percorsi formativi per volontari, familiari e operatori sanitari sulla gestione delle cardiopatie congenite.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80",
    color: "from-terracotta-500 to-rosa-500",
  },
];

export default function IniziativePage() {
  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-rosa-50 to-white">
        <div className="container-custom text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6">
              Le Nostre Iniziative
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Progetti per un{" "}
              <span className="heading-gradient">futuro migliore</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Scopri tutte le attività e i progetti di{" "}
              <em className="italic text-battiti-600">Battiti</em> per supportare
              chi convive con le{" "}
              <em className="italic text-battiti-600">cardiopatie congenite</em>.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* --- GRID INIZIATIVE --- */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INIZIATIVE.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 transition-all duration-500"
                >
                  {/* Immagine */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${item.color} opacity-60`} />
                    <div className="absolute bottom-4 left-4">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-display font-bold text-xl text-gray-900 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-battiti-600 text-sm font-semibold group-hover:gap-2 transition-all duration-300 cursor-pointer">
                      Scopri di più
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Vuoi partecipare alle nostre{" "}
              <span className="heading-gradient">iniziative</span>?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Contattaci per saperne di più o per proporci nuove idee e collaborazioni.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contatti" className="btn-primary">
                Contattaci
              </Link>
              <Link href="/dona" className="btn-secondary">
                <Heart className="w-5 h-5 mr-2" />
                Sostieni le iniziative
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

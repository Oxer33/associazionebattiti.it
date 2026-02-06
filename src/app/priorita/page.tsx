"use client";

// =============================================================================
// PRIORITÀ PAGE - Associazione Battiti
// Le nostre priorità e aree di intervento
// =============================================================================

import { motion } from "framer-motion";
import { Heart, Shield, Users, Brain, Sparkles, Target } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KeywordText from "@/components/ui/KeywordText";

// --- PRIORITÀ DATA ---
const PRIORITIES = [
  {
    icon: Heart,
    title: "Supporto emotivo ai pazienti",
    description:
      "Offriamo ascolto attivo e supporto psicologico a chi convive con le cardiopatie congenite, in ogni fase della vita.",
    color: "bg-battiti-50 text-battiti-500",
  },
  {
    icon: Users,
    title: "Accompagnamento delle famiglie",
    description:
      "Sosteniamo le famiglie nel percorso di cura, aiutandole a comprendere e affrontare la cardiopatia congenita dei propri cari.",
    color: "bg-rosa-50 text-rosa-500",
  },
  {
    icon: Brain,
    title: "Peer counseling",
    description:
      "Mettiamo in contatto pazienti con chi ha già vissuto esperienze simili, per un sostegno autentico e basato sull'esperienza.",
    color: "bg-terracotta-50 text-terracotta-500",
  },
  {
    icon: Shield,
    title: "Tutela dei diritti",
    description:
      "Ci battiamo per il riconoscimento dei diritti delle persone con cardiopatie congenite e delle loro famiglie.",
    color: "bg-battiti-50 text-battiti-500",
  },
  {
    icon: Sparkles,
    title: "Sensibilizzazione e informazione",
    description:
      "Promuoviamo campagne informative per aumentare la consapevolezza sulle cardiopatie congenite nella comunità.",
    color: "bg-rosa-50 text-rosa-500",
  },
  {
    icon: Target,
    title: "Collaborazione con i reparti",
    description:
      "Lavoriamo fianco a fianco con i medici e il personale ospedaliero dell'Ospedale Monaldi per offrire un supporto integrato.",
    color: "bg-terracotta-50 text-terracotta-500",
  },
];

export default function PrioritaPage() {
  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-battiti-50 to-white">
        <div className="container-custom text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6">
              Le Nostre Priorità
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Cosa ci sta più a{" "}
              <span className="heading-gradient">cuore</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              <KeywordText text="Le aree di intervento prioritarie di Battiti, per garantire il miglior supporto possibile ai pazienti con cardiopatie congenite e alle loro famiglie." />
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* --- GRID PRIORITÀ --- */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRIORITIES.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="group p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-500 h-full"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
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
              Vuoi saperne di più?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Scopri come contribuire alle nostre priorità e fare la differenza.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contatti" className="btn-primary">
                Contattaci
              </Link>
              <Link href="/dona" className="btn-secondary">
                <Heart className="w-5 h-5 mr-2" />
                Sostieni Battiti
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

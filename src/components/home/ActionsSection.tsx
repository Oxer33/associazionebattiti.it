"use client";

// =============================================================================
// ACTIONS SECTION - Homepage
// Bento grid con 3 azioni principali: Sostieni, Chiedi aiuto, Diventa volontario
// =============================================================================

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, HandHeart, Users } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

// Mappa delle icone per tipo
const iconMap = {
  Heart,
  HandHeart,
  Users,
} as const;

const ACTIONS_DATA = [
  {
    title: "Sostieni la causa",
    description:
      "Ogni donazione è un battito in più per chi ne ha bisogno. Il tuo contributo aiuta bambini e famiglie.",
    href: "/dona",
    cta: "Dona Ora",
    icon: "Heart" as const,
    gradient: "from-battiti-500 to-rosa-500",
    bgLight: "bg-battiti-50",
  },
  {
    title: "Chiedi aiuto",
    description:
      "Siamo qui per ascoltarti e supportarti nel tuo percorso con le cardiopatie congenite.",
    href: "/contatti",
    cta: "Contattaci",
    icon: "HandHeart" as const,
    gradient: "from-rosa-500 to-terracotta-400",
    bgLight: "bg-rosa-50",
  },
  {
    title: "Diventa volontario",
    description:
      "Unisciti alla nostra rete di persone straordinarie che fanno la differenza ogni giorno.",
    href: "/iscriviti",
    cta: "Iscriviti",
    icon: "Users" as const,
    gradient: "from-terracotta-500 to-terracotta-600",
    bgLight: "bg-terracotta-50",
  },
];

export default function ActionsSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* --- HEADER --- */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-50 text-battiti-600 text-sm font-semibold mb-4">
              Come puoi aiutare
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Insieme, facciamo la{" "}
              <span className="heading-gradient">differenza</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Ci sono tanti modi per sostenere chi convive con le{" "}
              <em className="italic text-battiti-600">cardiopatie congenite</em>
            </p>
          </div>
        </ScrollReveal>

        {/* --- BENTO GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACTIONS_DATA.map((action, index) => {
            const Icon = iconMap[action.icon];
            return (
              <ScrollReveal key={action.title} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-500 border border-gray-100 h-full flex flex-col"
                >
                  {/* Icona */}
                  <div
                    className={`w-14 h-14 rounded-2xl ${action.bgLight} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 text-battiti-500" />
                  </div>

                  {/* Titolo */}
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-3">
                    {action.title}
                  </h3>

                  {/* Descrizione */}
                  <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                    {action.description}
                  </p>

                  {/* CTA */}
                  <Link
                    href={action.href}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r ${action.gradient} text-white font-semibold text-sm hover:shadow-lg transition-all duration-300 self-start`}
                  >
                    {action.cta}
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>

                  {/* Decorative gradient overlay on hover */}
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`}
                  />
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

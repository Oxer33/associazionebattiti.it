"use client";

// =============================================================================
// CHI SIAMO PAGE - Associazione Battiti
// Layout asimmetrico moderno con timeline, galleria, certificazioni
// =============================================================================

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Users, Stethoscope, Award, Target, HandHeart } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KeywordText from "@/components/ui/KeywordText";

// --- TIMELINE DATA ---
const TIMELINE = [
  {
    year: "2024",
    title: "Fondazione di Battiti",
    description:
      "Nasce Battiti – AICCA all'interno dell'Ospedale Monaldi di Napoli, come punto di riferimento per le cardiopatie congenite.",
  },
  {
    year: "2024",
    title: "Primi progetti di sostegno",
    description:
      "Avvio delle attività di supporto emotivo, peer counseling e collaborazione con i reparti ospedalieri.",
  },
  {
    year: "2025",
    title: "Crescita e nuove iniziative",
    description:
      "Espansione delle attività, eventi di sensibilizzazione e nuove collaborazioni con medici e cardiochirurghi.",
  },
];

// --- VALORI ---
const VALUES = [
  {
    icon: Heart,
    title: "Sostegno",
    description: "Siamo al fianco di pazienti e famiglie in ogni momento del percorso.",
  },
  {
    icon: Users,
    title: "Comunità",
    description: "Costruiamo una rete solida di volontari, medici e famiglie unite.",
  },
  {
    icon: Stethoscope,
    title: "Competenza",
    description: "Collaboriamo con i migliori professionisti della cardiologia pediatrica.",
  },
  {
    icon: Target,
    title: "Innovazione",
    description: "Approccio umano e innovativo per migliorare la qualità della vita.",
  },
  {
    icon: Award,
    title: "Eccellenza",
    description: "Standard elevati in ogni attività di supporto e sensibilizzazione.",
  },
  {
    icon: HandHeart,
    title: "Empatia",
    description: "Ascolto attivo e vicinanza concreta nei momenti più delicati.",
  },
];

export default function ChiSiamoPage() {
  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-battiti-50 to-white overflow-hidden">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6">
                  Chi Siamo
                </span>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Un cuore di{" "}
                  <span className="heading-gradient">sostegno</span>
                </h1>
                <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                  <p>
                    <KeywordText text="Dal 2024, Battiti – AICCA è un punto di riferimento nella quotidianità delle persone con cardiopatie congenite e delle loro famiglie." />
                  </p>
                  <p>
                    <KeywordText text="L'associazione nasce all'interno dell'Ospedale Monaldi di Napoli e si sviluppa grazie alla collaborazione tra pazienti, famiglie, medici, cardiochirurghi, psicologi e peer counselor." />
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
                    alt="Il team di Battiti al lavoro"
                    width={800}
                    height={600}
                    className="w-full h-[450px] object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* --- MISSIONE --- */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                La nostra <span className="heading-gradient">missione</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                <KeywordText text="Il nostro obiettivo è trasformare un'esperienza difficile in una risorsa positiva: aiutiamo bambini, adolescenti e adulti cardiopatici congeniti a riconoscere e affrontare le sfide che questa condizione comporta, sostenendoli nella crescita e nel passaggio all'età adulta, con maggiore consapevolezza dei propri limiti ma anche delle proprie potenzialità." />
              </p>
            </div>
          </ScrollReveal>

          {/* Valori Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUES.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="group p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-500"
                >
                  <div className="w-12 h-12 rounded-2xl bg-battiti-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-6 h-6 text-battiti-500" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- TIMELINE --- */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                La nostra <span className="heading-gradient">storia</span>
              </h2>
              <p className="text-gray-600 text-lg">
                Il percorso di Battiti dalla fondazione ad oggi
              </p>
            </div>
          </ScrollReveal>

          <div className="max-w-2xl mx-auto">
            {TIMELINE.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <div className="flex gap-6 mb-12 last:mb-0">
                  {/* Timeline dot & line */}
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-battiti-500 shadow-lg shadow-battiti-500/30" />
                    {index < TIMELINE.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gradient-to-b from-battiti-300 to-gray-200 mt-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-8">
                    <span className="text-battiti-500 font-bold text-sm">
                      {item.year}
                    </span>
                    <h3 className="font-display font-bold text-xl text-gray-900 mt-1 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Vuoi far parte della nostra{" "}
              <span className="heading-gradient">famiglia</span>?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Unisciti a noi come <em className="italic text-battiti-600">volontario</em>{" "}
              o sostieni le nostre iniziative con una{" "}
              <em className="italic text-battiti-600">donazione</em>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dona" className="btn-primary">
                <Heart className="w-5 h-5 mr-2" fill="currentColor" />
                Dona Ora
              </Link>
              <Link href="/iscriviti" className="btn-secondary">
                Diventa Volontario
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

"use client";

// =============================================================================
// PATOLOGIE PAGE - Associazione Battiti
// Informazioni sulle cardiopatie congenite
// =============================================================================

import { motion } from "framer-motion";
import { Heart, AlertCircle, Stethoscope, Baby, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KeywordText from "@/components/ui/KeywordText";

// --- PATOLOGIE DATA ---
const PATOLOGIE = [
  {
    icon: Heart,
    title: "Difetti del setto",
    description:
      "I difetti del setto interatriale (DIA) e interventricolare (DIV) sono tra le cardiopatie congenite più comuni. Si tratta di aperture anomale nelle pareti che separano le camere del cuore.",
  },
  {
    icon: AlertCircle,
    title: "Tetralogia di Fallot",
    description:
      "La Tetralogia di Fallot è una cardiopatia congenita complessa che coinvolge quattro difetti strutturali del cuore. Richiede un intervento chirurgico correttivo.",
  },
  {
    icon: Stethoscope,
    title: "Coartazione aortica",
    description:
      "La coartazione aortica è un restringimento dell'aorta che ostacola il flusso sanguigno. Può essere trattata con intervento chirurgico o cateterismo.",
  },
  {
    icon: Baby,
    title: "Trasposizione dei grandi vasi",
    description:
      "In questa condizione, l'aorta e l'arteria polmonare sono invertite di posizione. Richiede un intervento chirurgico nei primi giorni di vita.",
  },
  {
    icon: Heart,
    title: "Sindrome del cuore sinistro ipoplasico",
    description:
      "Una condizione in cui il lato sinistro del cuore è gravemente sottosviluppato. Richiede una serie di interventi chirurgici complessi.",
  },
  {
    icon: User,
    title: "Cardiopatie congenite nell'adulto (GUCH)",
    description:
      "Grazie ai progressi della medicina, sempre più persone con cardiopatie congenite raggiungono l'età adulta. Il follow-up continuo è essenziale.",
  },
];

export default function PatologiePage() {
  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-rosa-50 to-white">
        <div className="container-custom text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6">
              Informazioni Mediche
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Le <span className="heading-gradient">cardiopatie</span> congenite
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              <KeywordText text="Le cardiopatie congenite sono difetti strutturali del cuore presenti dalla nascita. Colpiscono circa 8-10 neonati su 1000. Grazie ai progressi della cardiochirurgia, oggi la maggior parte dei pazienti può vivere una vita piena e attiva." />
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* --- INFO BOX --- */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <ScrollReveal>
            <div className="bg-battiti-50 rounded-3xl p-8 md:p-12 border border-battiti-100">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-battiti-100 flex items-center justify-center">
                  <AlertCircle className="w-7 h-7 text-battiti-600" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-gray-900 mb-3">
                    Nota importante
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    <KeywordText text="Le informazioni presenti in questa pagina hanno scopo puramente informativo e divulgativo. Non sostituiscono in alcun modo il consulto medico specialistico. Per qualsiasi dubbio o necessità, rivolgetevi sempre al vostro cardiologo di riferimento." />
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* --- GRID PATOLOGIE --- */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
              Principali <span className="heading-gradient">patologie</span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PATOLOGIE.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="group p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-500 h-full flex flex-col"
                >
                  <div className="w-12 h-12 rounded-2xl bg-battiti-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-6 h-6 text-battiti-500" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                    {item.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA REPARTI --- */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              I nostri reparti di{" "}
              <span className="heading-gradient">riferimento</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              L&apos;Ospedale Monaldi di Napoli ospita centri di eccellenza per la diagnosi e il trattamento delle cardiopatie congenite.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/reparti/cardiologia-pediatrica"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-gray-200 text-gray-700 font-medium hover:border-battiti-300 hover:text-battiti-600 transition-all duration-300"
              >
                Cardiologia Pediatrica
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/reparti/cardiochirurgia-pediatrica"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-gray-200 text-gray-700 font-medium hover:border-battiti-300 hover:text-battiti-600 transition-all duration-300"
              >
                Cardiochirurgia Pediatrica
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/reparti/centro-guch"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border-2 border-gray-200 text-gray-700 font-medium hover:border-battiti-300 hover:text-battiti-600 transition-all duration-300"
              >
                Centro GUCH
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

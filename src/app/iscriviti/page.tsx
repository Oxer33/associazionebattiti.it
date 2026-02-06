"use client";

// =============================================================================
// ISCRIVITI PAGE - Associazione Battiti
// Form per diventare volontario
// =============================================================================

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Send, Heart, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function IscrivitiPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-rosa-50 to-white">
        <div className="container-custom text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6">
              <Users className="w-4 h-4" />
              Diventa Volontario
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Unisciti alla nostra{" "}
              <span className="heading-gradient">famiglia</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Diventa parte della rete di <em className="italic text-battiti-600">volontari</em>{" "}
              che ogni giorno fa la differenza nella vita di chi convive con le{" "}
              <em className="italic text-battiti-600">cardiopatie congenite</em>.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* --- VANTAGGI VOLONTARIATO --- */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Heart,
                title: "Fai la differenza",
                description: "Il tuo tempo e la tua presenza possono cambiare la giornata di un paziente o di una famiglia.",
              },
              {
                icon: Users,
                title: "Entra in una comunità",
                description: "Fai parte di un gruppo di persone speciali unite dalla stessa missione di solidarietà.",
              },
              {
                icon: CheckCircle,
                title: "Cresci come persona",
                description: "L'esperienza del volontariato arricchisce umanamente e professionalmente.",
              },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.1}>
                <div className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-500 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-battiti-50 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-battiti-500" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- FORM ISCRIZIONE --- */}
      <section className="section-padding pt-0 bg-white">
        <div className="container-custom">
          <div className="max-w-xl mx-auto">
            <ScrollReveal>
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-3xl p-10 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-green-800 mb-2">
                    Richiesta inviata!
                  </h3>
                  <p className="text-green-600">
                    Grazie per il tuo interesse. Ti contatteremo presto!
                  </p>
                </motion.div>
              ) : (
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-6 text-center">
                    Compila il modulo di iscrizione
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Nome *</label>
                        <input
                          type="text"
                          required
                          placeholder="Il tuo nome"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Cognome *</label>
                        <input
                          type="text"
                          required
                          placeholder="Il tuo cognome"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="La tua email"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Telefono</label>
                      <input
                        type="tel"
                        placeholder="Il tuo numero"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Perché vuoi diventare volontario?
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Raccontaci la tua motivazione..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Invio in corso...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="w-5 h-5" />
                          Invia Richiesta
                        </span>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

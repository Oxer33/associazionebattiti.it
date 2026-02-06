"use client";

// =============================================================================
// CONTATTI PAGE - Associazione Battiti
// Form minimalista, mappa, contatti, social
// =============================================================================

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Linkedin } from "lucide-react";
import { CONTACTS, SOCIAL_LINKS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ContattiPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simula invio form (da collegare a un backend reale)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-battiti-50 to-white">
        <div className="container-custom text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6">
              Contattaci
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Vuoi contattare{" "}
              <span className="heading-gradient">Battiti</span>?
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Ci trovi spesso nei reparti dell&apos;Ospedale Monaldi di Napoli o puoi scriverci qui sotto.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* --- CONTENT --- */}
      <section className="section-padding pt-8 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* --- FORM --- */}
            <ScrollReveal direction="left">
              <div>
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
                  Inviaci un messaggio
                </h2>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-green-800 mb-2">
                      Messaggio inviato!
                    </h3>
                    <p className="text-green-600">
                      Ti risponderemo il prima possibile.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 text-green-700 underline text-sm"
                    >
                      Invia un altro messaggio
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Nome *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all duration-300"
                          placeholder="Il tuo nome"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all duration-300"
                          placeholder="La tua email"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Oggetto
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all duration-300"
                        placeholder="Di cosa vuoi parlare?"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Messaggio *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all duration-300 resize-none"
                        placeholder="Scrivi il tuo messaggio..."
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
                          Invia Messaggio
                        </span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* --- INFO CONTATTI --- */}
            <ScrollReveal direction="right">
              <div className="space-y-8">
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
                  I nostri recapiti
                </h2>

                {/* Cards contatti */}
                <div className="space-y-4">
                  {[
                    {
                      icon: Mail,
                      label: "Donazioni",
                      value: CONTACTS.emailDonazioni,
                      href: `mailto:${CONTACTS.emailDonazioni}`,
                    },
                    {
                      icon: Mail,
                      label: "Info generiche",
                      value: CONTACTS.email,
                      href: `mailto:${CONTACTS.email}`,
                    },
                    {
                      icon: Phone,
                      label: "Chiamaci",
                      value: CONTACTS.phoneFormatted,
                      href: `tel:${CONTACTS.phone.replace(/\s/g, "")}`,
                    },
                    {
                      icon: MapPin,
                      label: "Dove siamo",
                      value: CONTACTS.address,
                      href: CONTACTS.googleMapsUrl,
                    },
                  ].map((contact) => (
                    <a
                      key={contact.label}
                      href={contact.href}
                      target={contact.icon === MapPin ? "_blank" : undefined}
                      rel={contact.icon === MapPin ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors duration-300 group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-battiti-50 flex items-center justify-center group-hover:bg-battiti-100 transition-colors">
                        <contact.icon className="w-5 h-5 text-battiti-500" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">{contact.label}</p>
                        <p className="text-gray-900 font-medium">{contact.value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Social */}
                <div>
                  <h3 className="font-display font-semibold text-gray-900 mb-4">
                    Seguici sui social
                  </h3>
                  <div className="flex items-center gap-3">
                    {[
                      { icon: Facebook, href: SOCIAL_LINKS.facebook, label: "Facebook" },
                      { icon: Instagram, href: SOCIAL_LINKS.instagram, label: "Instagram" },
                      { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-gray-100 hover:bg-battiti-500 text-gray-600 hover:text-white transition-all duration-300"
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Mappa placeholder */}
                <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.5!2d14.2!3d40.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDUxJzAwLjAiTiAxNMKwMTInMDAuMCJF!5e0!3m2!1sit!2sit!4v1"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Posizione Associazione Battiti - Napoli"
                    className="w-full"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

// =============================================================================
// FOOTER COMPONENT - Associazione Battiti
// Footer minimalista con link, social icons, contatti
// =============================================================================

import Link from "next/link";
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { SITE_CONFIG, CONTACTS, SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white">
      {/* --- CTA BANNER PRE-FOOTER --- */}
      <div className="bg-gradient-to-r from-battiti-600 to-rosa-500">
        <div className="container-custom py-16 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ogni donazione è un <em className="italic">battito</em> in più
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Sostieni chi nasce e convive con le <em className="italic">cardiopatie congenite</em>.
            Insieme possiamo fare la differenza.
          </p>
          <Link href="/dona" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-battiti-600 font-bold rounded-full hover:bg-gray-50 hover:scale-105 transition-all duration-300 shadow-lg">
            <Heart className="w-5 h-5" fill="currentColor" />
            DONA ORA
          </Link>
        </div>
      </div>

      {/* --- FOOTER CONTENT --- */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* --- COLONNA 1: BRAND --- */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Heart className="w-7 h-7 text-battiti-500" fill="currentColor" />
              <span className="font-display font-bold text-xl">{SITE_CONFIG.name}</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {SITE_CONFIG.description}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-battiti-500 text-gray-400 hover:text-white transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-battiti-500 text-gray-400 hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-battiti-500 text-gray-400 hover:text-white transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* --- COLONNA 2: CHI SIAMO --- */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white mb-4">
              Chi siamo
            </h3>
            <ul className="space-y-3">
              {[
                { label: "L'associazione", href: "/chi-siamo" },
                { label: "Le nostre priorità", href: "/priorita" },
                { label: "Iscriviti", href: "/iscriviti" },
                { label: "Contattaci", href: "/contatti" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- COLONNA 3: INIZIATIVE --- */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white mb-4">
              Iniziative
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Donazioni", href: "/dona" },
                { label: "Ultime Notizie", href: "/notizie" },
                { label: "Eventi", href: "/notizie" },
                { label: "Iniziative", href: "/iniziative" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- COLONNA 4: CONTATTI --- */}
          <div>
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white mb-4">
              Contattaci
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACTS.email}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  {CONTACTS.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACTS.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  {CONTACTS.phoneFormatted}
                </a>
              </li>
              <li>
                <a
                  href={CONTACTS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-gray-400 hover:text-white text-sm transition-colors duration-200"
                >
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  {CONTACTS.address}
                </a>
              </li>
              <li className="text-gray-500 text-sm">
                CF: {SITE_CONFIG.cf}
              </li>
            </ul>
          </div>
        </div>

        {/* --- DIVIDER --- */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} {SITE_CONFIG.name}. Tutti i diritti riservati.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-gray-500 hover:text-white text-sm transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/cookies"
                className="text-gray-500 hover:text-white text-sm transition-colors duration-200"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

// =============================================================================
// COOKIE POLICY PAGE - Associazione Battiti
// Informativa sull'utilizzo dei cookie
// =============================================================================

import ScrollReveal from "@/components/ui/ScrollReveal";
import { CONTACTS, SITE_CONFIG } from "@/lib/constants";

export default function CookiePage() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <ScrollReveal>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cookie Policy
            </h1>
            <p className="text-gray-600 text-lg">
              Informativa sull&apos;utilizzo dei cookie su {SITE_CONFIG.url}.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-8 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose prose-gray prose-lg">
            <ScrollReveal>
              <div className="space-y-8 text-gray-600 leading-relaxed">
                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    1. Cosa sono i cookie
                  </h2>
                  <p>
                    I cookie sono piccoli file di testo che vengono memorizzati sul tuo dispositivo
                    quando visiti un sito web. Servono a migliorare la tua esperienza di navigazione
                    e a fornire informazioni utili al proprietario del sito.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    2. Cookie utilizzati
                  </h2>
                  <p>Il nostro sito utilizza le seguenti tipologie di cookie:</p>
                  <ul className="list-disc pl-6 space-y-2 mt-3">
                    <li>
                      <strong>Cookie tecnici:</strong> necessari per il funzionamento del sito
                      e non richiedono il tuo consenso.
                    </li>
                    <li>
                      <strong>Cookie analitici:</strong> utilizzati per raccogliere informazioni
                      anonime sull&apos;utilizzo del sito (es. Google Analytics).
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    3. Come gestire i cookie
                  </h2>
                  <p>
                    Puoi gestire le preferenze sui cookie direttamente dal tuo browser.
                    Ogni browser offre la possibilità di accettare, rifiutare o eliminare i cookie.
                    Tieni presente che disabilitare i cookie potrebbe influire sul funzionamento del sito.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    4. Cookie di terze parti
                  </h2>
                  <p>
                    Il sito potrebbe contenere link a siti esterni o widget di terze parti
                    (es. Google Maps, social media) che potrebbero installare propri cookie.
                    Per questi cookie, si rimanda alle rispettive informative privacy.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 mt-8">
                  <p className="text-sm text-gray-500">
                    Ultimo aggiornamento: Gennaio 2025. Per qualsiasi domanda,
                    contattaci a <a href={`mailto:${CONTACTS.email}`} className="text-battiti-600 underline">{CONTACTS.email}</a>.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

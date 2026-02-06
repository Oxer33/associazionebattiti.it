"use client";

// =============================================================================
// PRIVACY POLICY PAGE - Associazione Battiti
// Pagina informativa sulla privacy e trattamento dati
// =============================================================================

import ScrollReveal from "@/components/ui/ScrollReveal";
import { CONTACTS, SITE_CONFIG } from "@/lib/constants";

export default function PrivacyPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <ScrollReveal>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Privacy Policy
            </h1>
            <p className="text-gray-600 text-lg">
              Informativa sul trattamento dei dati personali ai sensi del GDPR (Regolamento UE 2016/679).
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
                    1. Titolare del trattamento
                  </h2>
                  <p>
                    Il titolare del trattamento dei dati è <strong>{SITE_CONFIG.name}</strong>,
                    con sede in {CONTACTS.address}, C.F. {SITE_CONFIG.cf}.
                    Per contatti: <a href={`mailto:${CONTACTS.email}`} className="text-battiti-600 underline">{CONTACTS.email}</a>.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    2. Dati raccolti
                  </h2>
                  <p>
                    I dati personali che potremmo raccogliere includono: nome, cognome, indirizzo email,
                    numero di telefono e qualsiasi altra informazione fornita volontariamente tramite
                    i moduli di contatto o donazione presenti sul sito.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    3. Finalità del trattamento
                  </h2>
                  <p>I dati personali sono trattati per le seguenti finalità:</p>
                  <ul className="list-disc pl-6 space-y-2 mt-3">
                    <li>Rispondere alle richieste di contatto e informazioni</li>
                    <li>Gestire le donazioni e rilasciare ricevute fiscali</li>
                    <li>Gestire le iscrizioni come volontari</li>
                    <li>Inviare comunicazioni relative alle attività dell&apos;associazione</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    4. Base giuridica
                  </h2>
                  <p>
                    Il trattamento dei dati è basato sul consenso dell&apos;interessato e/o
                    sull&apos;esecuzione di un contratto o misure precontrattuali.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    5. Diritti dell&apos;interessato
                  </h2>
                  <p>
                    L&apos;interessato ha il diritto di accesso, rettifica, cancellazione,
                    limitazione del trattamento, portabilità dei dati e opposizione,
                    contattando il titolare all&apos;indirizzo email sopra indicato.
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                    6. Conservazione dei dati
                  </h2>
                  <p>
                    I dati personali sono conservati per il tempo necessario al raggiungimento
                    delle finalità per cui sono stati raccolti e comunque non oltre i termini
                    previsti dalla normativa vigente.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 mt-8">
                  <p className="text-sm text-gray-500">
                    Ultimo aggiornamento: Gennaio 2025. Per qualsiasi domanda sulla privacy,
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

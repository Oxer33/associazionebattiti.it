"use client";

// =============================================================================
// DONA ORA PAGE - Associazione Battiti
// Form di donazione con importi predefiniti, metodi di pagamento
// Basato sullo screenshot 2 del sito originale
// =============================================================================

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, CreditCard, Building2, Lock, ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { DONATION_AMOUNTS } from "@/lib/constants";

export default function DonaPage() {
  const [amount, setAmount] = useState(100);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"carta" | "bonifico">("carta");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  // Importo effettivo da usare
  const effectiveAmount = isCustom ? Number(customAmount) || 0 : amount;

  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-battiti-50 to-white">
        <div className="container-custom text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6">
              <Heart className="w-4 h-4" fill="currentColor" />
              Sostieni Battiti
            </div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Ogni donazione è un{" "}
              <span className="heading-gradient">battito</span> in più
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Il tuo contributo aiuta chi nasce e convive con le{" "}
              <em className="italic text-battiti-600">cardiopatie congenite</em>.
              Insieme possiamo fare la differenza.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* --- DONATION FORM --- */}
      <section className="section-padding pt-8 bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <ScrollReveal>
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                {/* --- IMPORTO --- */}
                <div className="p-8 border-b border-gray-100">
                  <h2 className="font-display text-xl font-bold text-gray-900 mb-6">
                    Scegli l&apos;importo
                  </h2>

                  {/* Input importo grande */}
                  <div className="relative mb-6">
                    <input
                      type="number"
                      value={isCustom ? customAmount : amount}
                      onChange={(e) => {
                        setIsCustom(true);
                        setCustomAmount(e.target.value);
                      }}
                      className="w-full text-3xl font-bold text-gray-900 px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-battiti-500 focus:outline-none transition-colors duration-300"
                      placeholder="100,00"
                      min="1"
                    />
                    <span className="absolute right-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-battiti-500">
                      €
                    </span>
                  </div>

                  {/* Quick amounts */}
                  <div className="flex flex-wrap gap-3">
                    {DONATION_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        onClick={() => {
                          setAmount(amt);
                          setIsCustom(false);
                          setCustomAmount("");
                        }}
                        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                          !isCustom && amount === amt
                            ? "bg-battiti-500 text-white shadow-lg shadow-battiti-500/25"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {amt}€
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        setIsCustom(true);
                        setCustomAmount("");
                      }}
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                        isCustom
                          ? "bg-battiti-500 text-white shadow-lg shadow-battiti-500/25"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      Scegli l&apos;importo
                    </button>
                  </div>
                </div>

                {/* --- METODO DI PAGAMENTO --- */}
                <div className="p-8 border-b border-gray-100">
                  <h2 className="font-display text-lg font-bold text-battiti-600 mb-4">
                    Metodo di pagamento
                  </h2>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setPaymentMethod("carta")}
                      className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                        paymentMethod === "carta"
                          ? "bg-battiti-50 border-2 border-battiti-500 text-battiti-600"
                          : "bg-gray-50 border-2 border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      Carta di credito
                    </button>
                    <button
                      onClick={() => setPaymentMethod("bonifico")}
                      className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                        paymentMethod === "bonifico"
                          ? "bg-battiti-50 border-2 border-battiti-500 text-battiti-600"
                          : "bg-gray-50 border-2 border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                      Bonifico
                    </button>
                  </div>
                </div>

                {/* --- DATI PERSONALI --- */}
                <div className="p-8 border-b border-gray-100">
                  <h2 className="font-display text-lg font-bold text-battiti-600 mb-4">
                    Dati personali
                  </h2>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Nome *
                        </label>
                        <input
                          type="text"
                          placeholder="Nome"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Cognome
                        </label>
                        <input
                          type="text"
                          placeholder="Cognome"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                      />
                    </div>

                    {/* Donazione anonima */}
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-battiti-500 focus:ring-battiti-500"
                      />
                      <span className="text-sm text-gray-600">
                        Donazione anonima
                      </span>
                    </label>

                    {/* Commento */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Commento
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Lascia un commento"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* --- CARTA DI CREDITO (se selezionata) --- */}
                {paymentMethod === "carta" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-8 border-b border-gray-100"
                  >
                    <h2 className="font-display text-lg font-bold text-battiti-600 mb-2">
                      Dati carta di credito
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <Lock className="w-4 h-4 text-green-500" />
                      Pagamento sicuro con crittografia SSL
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Numero carta *
                          </label>
                          <input
                            type="text"
                            placeholder="Card Number"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            CVC *
                          </label>
                          <input
                            type="text"
                            placeholder="CVC"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Intestatario *
                          </label>
                          <input
                            type="text"
                            placeholder="Cardholder Name"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Scadenza *
                          </label>
                          <input
                            type="text"
                            placeholder="MM / YY"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- BONIFICO INFO --- */}
                {paymentMethod === "bonifico" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="p-8 border-b border-gray-100"
                  >
                    <h2 className="font-display text-lg font-bold text-battiti-600 mb-4">
                      Dati per il bonifico
                    </h2>
                    <div className="bg-gray-50 rounded-2xl p-6 space-y-2 text-sm">
                      <p><strong>Intestatario:</strong> Associazione Battiti</p>
                      <p><strong>IBAN:</strong> Contatta info@associazionebattiti.it</p>
                      <p><strong>Causale:</strong> Donazione liberale</p>
                    </div>
                  </motion.div>
                )}

                {/* --- TERMINI E TOTALE --- */}
                <div className="p-8">
                  {/* Accetta termini */}
                  <label className="flex items-start gap-2 cursor-pointer mb-6">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="w-4 h-4 mt-0.5 rounded border-gray-300 text-battiti-500 focus:ring-battiti-500"
                    />
                    <span className="text-sm text-gray-600">
                      Accetti i termini?{" "}
                      <button
                        onClick={() => setShowTerms(!showTerms)}
                        className="text-battiti-600 underline font-medium"
                      >
                        Mostra Termini
                      </button>
                    </span>
                  </label>

                  {/* Termini espandibili */}
                  {showTerms && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mb-6 bg-gray-50 rounded-2xl p-6 text-sm text-gray-600 space-y-2 max-h-48 overflow-y-auto"
                    >
                      <p className="font-semibold text-gray-800">Termini e Condizioni per le Donazioni Online</p>
                      <p><strong>1. Modalità di Donazione</strong> - Le donazioni vengono processate in modo sicuro.</p>
                      <p><strong>2. Importo della Donazione</strong> - È possibile scegliere importi predefiniti o personalizzati.</p>
                      <p><strong>3. Ricevuta e Detrazioni Fiscali</strong> - Verrà inviata ricevuta via email.</p>
                      <p><strong>4. Rimborso delle Donazioni</strong> - Le donazioni non sono rimborsabili.</p>
                      <p><strong>5. Protezione dei Dati Personali</strong> - I dati sono trattati secondo il GDPR.</p>
                      <p><strong>6. Responsabilità</strong> - L&apos;associazione si impegna ad utilizzare i fondi per le finalità statutarie.</p>
                      <p><strong>7. Modifiche ai Termini</strong> - I termini possono essere aggiornati periodicamente.</p>
                      <p><strong>8. Contatti</strong> - Per info: donazioni@associazionebattiti.it</p>
                    </motion.div>
                  )}

                  {/* Totale */}
                  <div className="flex items-center gap-4 mb-6 p-4 bg-battiti-50 rounded-2xl">
                    <span className="px-4 py-2 bg-battiti-500 text-white text-sm font-bold rounded-xl">
                      Donation Total:
                    </span>
                    <span className="text-2xl font-bold text-gray-900">
                      {effectiveAmount.toFixed(2).replace(".", ",")}€
                    </span>
                  </div>

                  {/* Submit button */}
                  <button
                    disabled={!acceptTerms || effectiveAmount <= 0}
                    className="btn-primary w-full text-lg !py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Heart className="w-5 h-5 mr-2" fill="currentColor" />
                    DONA ORA
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

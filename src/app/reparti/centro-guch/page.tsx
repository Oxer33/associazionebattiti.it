"use client";

// =============================================================================
// CENTRO GUCH PAGE - Grown Up Congenital Heart
// =============================================================================

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import KeywordText from "@/components/ui/KeywordText";

export default function CentroGuchPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-battiti-50 to-white">
        <div className="container-custom">
          <ScrollReveal>
            <Link href="/" className="inline-flex items-center gap-2 text-battiti-600 text-sm font-medium mb-6 hover:gap-3 transition-all">
              <ArrowLeft className="w-4 h-4" />
              Torna alla home
            </Link>
            <span className="block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6 w-fit">
              I Reparti
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Il Centro <span className="heading-gradient">GUCH</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl">
              <KeywordText text="GUCH – Grown Up Congenital Heart: il centro dedicato agli adulti con cardiopatie congenite dell'Ospedale Monaldi di Napoli." />
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal direction="left">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1559757175-7cb057fba93c?w=800&q=80"
                  alt="Centro GUCH - Grown Up Congenital Heart"
                  width={800}
                  height={600}
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold text-gray-900">
                  Grown Up Congenital Heart
                </h2>
                <div className="text-gray-600 leading-relaxed space-y-4">
                  <p>
                    <KeywordText text="Il centro GUCH si dedica alla cura e al follow-up degli adulti con cardiopatie congenite, un'area della medicina in costante crescita grazie ai progressi della cardiochirurgia pediatrica." />
                  </p>
                  <p>
                    <KeywordText text="Il centro offre un approccio multidisciplinare che include cardiologia, cardiochirurgia, psicologia e supporto sociale, per accompagnare i pazienti adulti in ogni aspetto della loro vita con la cardiopatia congenita." />
                  </p>
                  <p>
                    <KeywordText text="Battiti supporta il centro GUCH con attività di peer counseling, sensibilizzazione e supporto emotivo per i pazienti adulti e le loro famiglie." />
                  </p>
                </div>
                <Link href="/contatti" className="btn-primary">
                  Contattaci per informazioni
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

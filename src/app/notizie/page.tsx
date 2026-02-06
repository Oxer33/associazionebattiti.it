"use client";

// =============================================================================
// NOTIZIE PAGE - Associazione Battiti
// Blog con card layout, categorie, ricerca
// =============================================================================

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { NEWS_ITEMS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useState } from "react";

// Categorie disponibili
const CATEGORIES = ["Tutte", "Congressi e aggiornamenti", "Eventi"];

export default function NotiziePage() {
  const [activeCategory, setActiveCategory] = useState("Tutte");
  const [searchQuery, setSearchQuery] = useState("");

  // Filtra notizie
  const filteredNews = NEWS_ITEMS.filter((news) => {
    const matchesCategory =
      activeCategory === "Tutte" || news.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      news.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* --- HERO --- */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-battiti-50 to-white">
        <div className="container-custom text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-100 text-battiti-600 text-sm font-semibold mb-6">
              Notizie
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Ultime notizie da{" "}
              <span className="heading-gradient">Battiti</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
              Aggiornamenti, eventi e novità dal mondo delle{" "}
              <em className="italic text-battiti-600">cardiopatie congenite</em>.
            </p>

            {/* Barra ricerca */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cerca notizie..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-battiti-500/20 focus:border-battiti-300 transition-all duration-300"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* --- FILTRI CATEGORIE --- */}
      <section className="pb-8">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-battiti-500 text-white shadow-lg shadow-battiti-500/25"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* --- NEWS GRID --- */}
      <section className="section-padding pt-8 bg-white">
        <div className="container-custom">
          {filteredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((news, index) => (
                <ScrollReveal key={news.id} delay={index * 0.1}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 border border-gray-100"
                  >
                    {/* Immagine */}
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={news.image}
                        alt={news.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-battiti-600 text-xs font-semibold">
                          {news.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-gray-400 text-sm mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {news.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {news.readTime}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-battiti-600 transition-colors">
                        {news.title}
                      </h3>

                      <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                        {news.excerpt}
                      </p>

                      <Link
                        href={`/notizie/${news.slug}`}
                        className="inline-flex items-center gap-1 text-battiti-600 text-sm font-semibold group-hover:gap-2 transition-all duration-300"
                      >
                        Leggi di più
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.article>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">
                Nessuna notizia trovata per i filtri selezionati.
              </p>
            </div>
          )}

          {/* Citazione */}
          <ScrollReveal>
            <div className="mt-20 text-center">
              <blockquote className="font-display text-2xl md:text-3xl text-gray-400 italic max-w-3xl mx-auto">
                &ldquo;Non possiamo fare grandi cose, solo piccole cose con grande amore.&rdquo;
              </blockquote>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

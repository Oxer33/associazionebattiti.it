"use client";

// =============================================================================
// NEWS SECTION - Homepage
// Ultime notizie in card layout moderno
// =============================================================================

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { NEWS_ITEMS } from "@/lib/constants";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function NewsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* --- HEADER --- */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-battiti-50 text-battiti-600 text-sm font-semibold mb-4">
                Ultime Notizie
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                Notizie da{" "}
                <span className="heading-gradient">Battiti</span>
              </h2>
            </div>
            <Link
              href="/notizie"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-battiti-600 font-semibold hover:gap-3 transition-all duration-300"
            >
              Tutte le notizie
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* --- NEWS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_ITEMS.map((news, index) => (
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
                  {/* Badge categoria */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-battiti-600 text-xs font-semibold">
                      {news.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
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

                  {/* Titolo */}
                  <h3 className="font-display font-bold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-battiti-600 transition-colors duration-300">
                    {news.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                    {news.excerpt}
                  </p>

                  {/* Read more */}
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
      </div>
    </section>
  );
}

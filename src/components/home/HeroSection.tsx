"use client";

// =============================================================================
// HERO SECTION - Homepage Associazione Battiti
// Full-screen hero con immagine di sfondo, overlay gradient, testo impattante
// =============================================================================

import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* --- BACKGROUND IMAGE --- */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1584515933487-779824d29309?w=1920&q=80')",
        }}
      >
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-battiti-900/30 to-transparent" />
      </div>

      {/* --- CONTENT --- */}
      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm mb-8"
          >
            <Heart className="w-4 h-4 text-battiti-400" fill="currentColor" />
            <span>Associazione Battiti – AICCA</span>
          </motion.div>

          {/* Titolo principale */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Vicini ai{" "}
            <span className="bg-gradient-to-r from-battiti-400 to-rosa-400 bg-clip-text text-transparent">
              cuori
            </span>{" "}
            che soffrono
          </h1>

          {/* Sottotitolo con motto napoletano */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-white/80 mb-4 font-light italic"
          >
            &ldquo;&#39;O ssaje comme fa &#39;o core!&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto"
          >
            Supporto ai pazienti con{" "}
            <em className="italic text-battiti-300">cardiopatie congenite</em> e
            alle loro <em className="italic text-battiti-300">famiglie</em>,
            in collaborazione con l&apos;Ospedale Monaldi di Napoli
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/dona" className="btn-primary text-lg !px-10 !py-4">
              <Heart className="w-5 h-5 mr-2" fill="currentColor" />
              DONA ORA
            </Link>
            <Link
              href="/chi-siamo"
              className="inline-flex items-center gap-2 px-8 py-4 text-white/90 border-2 border-white/30 rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300 font-medium"
            >
              Scopri chi siamo
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* --- SCROLL INDICATOR --- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs uppercase tracking-widest">Scorri</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}

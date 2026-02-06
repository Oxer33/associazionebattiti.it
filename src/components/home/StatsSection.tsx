"use client";

// =============================================================================
// STATS SECTION - Homepage
// Contatori animati con sfondo gradient
// =============================================================================

import { STATS } from "@/lib/constants";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function StatsSection() {
  return (
    <section className="relative py-20 bg-gradient-to-r from-battiti-600 via-rosa-500 to-terracotta-500 overflow-hidden">
      {/* Pattern decorativo di sfondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white" />
        <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-white" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-white" />
      </div>

      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  duration={2000 + index * 300}
                  className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white"
                />
                <p className="text-white/80 text-sm md:text-base mt-2 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

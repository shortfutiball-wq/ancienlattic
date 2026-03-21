"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Star, TrendingUp } from "lucide-react";

export function Hero() {
  return (
    <section className="pt-32 pb-24 px-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold uppercase tracking-widest mb-8"
              style={{ borderColor: "var(--border)", color: "var(--lime)", background: "#f0ffe0" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--lime)" }} />
              Agence digitale · Commerces locaux
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-6xl md:text-7xl font-black tracking-tight leading-[0.95] mb-6"
              style={{ color: "var(--text)" }}
            >
              Le bouche-à-oreille
              <br />
              <span style={{ color: "#b0b0b0" }}>a ses limites.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base leading-relaxed mb-10 max-w-md"
              style={{ color: "var(--muted)" }}
            >
              On transforme votre présence en ligne en machine à générer des clients.
              Sites haute conversion, SEO local dominant, automatisation des relances.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="flex items-center gap-4 flex-wrap"
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition-all hover:brightness-105 active:scale-95"
                style={{ background: "var(--lime)", color: "#0d0d0d" }}
              >
                Recevoir mon audit gratuit <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-xs" style={{ color: "var(--muted)" }}>
                Aucun engagement · Réponse sous 24h
              </p>
            </motion.div>
          </div>

          {/* Right — résultats clients */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex-1 w-full max-w-lg"
          >
            <div
              className="rounded-2xl border p-6 relative overflow-hidden"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              {/* Google snippet mock */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-xs font-mono" style={{ color: "var(--muted)" }}>google.com · résultat local</span>
              </div>

              <div
                className="rounded-xl border p-4 mb-4"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--lime)" }}
                  >
                    <MapPin className="w-5 h-5" style={{ color: "#0d0d0d" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate" style={{ color: "var(--text)" }}>Plombier Paris 15 — Client Lattic</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                      <span className="text-xs ml-1" style={{ color: "var(--muted)" }}>4.9 (127 avis)</span>
                    </div>
                    <p className="text-xs mt-1" style={{ color: "var(--lime)", filter: "brightness(0.75)" }}>
                      #1 sur Google · Ouvert maintenant
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1" style={{ color: "var(--muted)" }}>
                    <span className="font-medium">Demandes de devis / semaine</span>
                    <span className="font-bold" style={{ color: "var(--text)" }}>+340%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "var(--border)" }}>
                    <div className="h-full rounded-full" style={{ background: "var(--lime)", width: "85%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1" style={{ color: "var(--muted)" }}>
                    <span className="font-medium">Chiffre d&apos;affaires mensuel</span>
                    <span className="font-bold" style={{ color: "var(--text)" }}>+5 000 €</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "var(--border)" }}>
                    <div className="h-full rounded-full" style={{ background: "var(--lime)", width: "65%" }} />
                  </div>
                </div>
              </div>

              {/* Bottom label */}
              <div className="flex items-center justify-between mt-5 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" style={{ color: "var(--lime)", filter: "brightness(0.75)" }} />
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--muted)" }}>résultats en 90 jours</span>
                </div>
                <div className="text-xs font-black" style={{ color: "var(--lime)", filter: "brightness(0.75)" }}>Lattic</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

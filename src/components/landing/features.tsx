"use client";

import { motion } from "framer-motion";
import { Globe, Search, Zap } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Site Web Haute Conversion",
    description: "Un site conçu pour transformer chaque visiteur en demande de devis. Design pro, rapide, optimisé mobile.",
  },
  {
    icon: Search,
    title: "Domination Google Locale",
    description: "On vous place tout en haut des recherches dans votre secteur. Vos concurrents vous regarderont passer.",
  },
  {
    icon: Zap,
    title: "Automatisation Business",
    description: "Relances clients, gestion de RDV, suivis automatiques — on automatise vos tâches répétitives.",
  },
];

const FULL_RULE = <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />;
const CONTAINED_RULE = (
  <div className="max-w-6xl mx-auto">
    <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
  </div>
);

export function Features() {
  return (
    <section id="services" className="border-t" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-10 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>Nos domaines d&apos;expertise</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight" style={{ color: "var(--text)" }}>
              Tout ce qu&apos;il faut
              <br />
              <span style={{ color: "#c8c8c8" }}>pour dominer localement</span>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed lg:text-right" style={{ color: "var(--muted)" }}>
              Une approche complète : visibilité, conversion et automatisation.
            </p>
          </div>
        </motion.div>
      </div>

      {FULL_RULE}

      {/* Bento — service highlight */}
      <div className="max-w-6xl mx-auto px-10 pt-12 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 rounded-2xl border p-6"
            style={{ background: "var(--bg)", borderColor: "var(--border)" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-xs font-mono" style={{ color: "var(--muted)" }}>google.com · recherche locale</span>
            </div>
            <div className="space-y-2">
              {["Plombier Paris 15", "Avocat droit immobilier Lyon", "Restaurant gastronomique Marseille"].map((q, i) => (
                <div
                  key={q}
                  className="flex items-center gap-3 rounded-xl px-4 py-3"
                  style={{ background: i === 0 ? "var(--lime)" : "var(--bg-card)" }}
                >
                  <Search className="w-3.5 h-3.5 shrink-0" style={{ color: i === 0 ? "#0d0d0d" : "var(--muted)" }} />
                  <span className="text-xs font-medium" style={{ color: i === 0 ? "#0d0d0d" : "var(--muted)" }}>{q}</span>
                  {i === 0 && (
                    <span className="ml-auto text-xs font-black" style={{ color: "#0d0d0d" }}>#1</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border p-6 flex flex-col items-center justify-center gap-4"
            style={{ background: "var(--bg)", borderColor: "var(--border)" }}
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl shadow-md" style={{ background: "var(--lime)", color: "#0d0d0d" }}>
              L
            </div>
            <div className="text-center">
              <p className="font-bold text-sm" style={{ color: "var(--text)" }}>Lattic</p>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Agence digitale locale</p>
            </div>
          </motion.div>
        </div>
      </div>

      {CONTAINED_RULE}

      {/* 3 service cards */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-10 py-12"
              style={{
                borderRight: i < services.length - 1 ? "1px solid rgba(0,0,0,0.09)" : "none",
              }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--bg-card)" }}>
                <s.icon className="w-5 h-5" style={{ color: "var(--muted)" }} />
              </div>
              <h3 className="font-bold text-sm mb-2" style={{ color: "var(--text)" }}>{s.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

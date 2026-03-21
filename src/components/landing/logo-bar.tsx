"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "50+", label: "Commerces accompagnés" },
  { value: "340%", label: "De devis en moyenne" },
  { value: "90j", label: "Pour voir les résultats" },
  { value: "0€", label: "D'engagement pour l'audit" },
];

const logos = ["Le Figaro", "La Provence", "Le Parisien", "Le Point", "Les Échos"];

export function LogoBar() {
  return (
    <section className="border-y" style={{ borderColor: "var(--border)" }}>
      {/* Stats globaux */}
      <div className="max-w-6xl mx-auto px-10 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-black mb-1" style={{ color: "var(--text)" }}>
                {s.value}
              </div>
              <div className="text-xs font-medium" style={{ color: "var(--muted)" }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px" style={{ background: "var(--border)" }} />

      {/* Press logos */}
      <div className="max-w-6xl mx-auto px-10 py-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--muted)" }}>
          Ils parlent de nous
        </p>
        <div className="flex items-center justify-center gap-10 flex-wrap">
          {logos.map((l) => (
            <span
              key={l}
              className="text-sm font-black uppercase tracking-widest"
              style={{ color: "#c0c0c0" }}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

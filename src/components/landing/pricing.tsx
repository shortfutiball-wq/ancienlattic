"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

const withoutUs = [
  "Invisible sur Google (zéro trafic)",
  "Dépendance totale au bouche-à-oreille",
  "Publicités qui gaspillent votre budget",
  "Aucun nouveau devis via votre site",
  "Chiffre d'affaires qui stagne",
];

const withUs = [
  "N°1 sur Google dans votre ville",
  "Flux continu de nouveaux prospects",
  "Publicités rentables pilotées au ROI",
  "Un site qui vend et convertit 24h/24",
  "Croissance garantie chaque mois",
];

export function Pricing() {
  return (
    <section className="border-t" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>
      <div className="max-w-6xl mx-auto px-10 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>Pourquoi nous choisir</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: "var(--text)" }}>
            La différence est
            <br />
            <span style={{ color: "#c0c0c0" }}>immédiatement visible</span>
          </h2>
        </motion.div>
      </div>

      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />

      <div className="max-w-6xl mx-auto px-10 pt-16 pb-28">
        <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
          {/* Sans nous */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 rounded-2xl border p-7 flex flex-col gap-5"
            style={{ background: "var(--bg)", borderColor: "var(--border)" }}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>Sans nous</p>
              <p className="text-2xl font-black" style={{ color: "var(--text)" }}>Vous stagnez</p>
            </div>
            <ul className="space-y-3">
              {withoutUs.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs" style={{ color: "var(--muted)" }}>
                  <X className="w-3.5 h-3.5 shrink-0 mt-0.5 text-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Avec nous */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex-1 rounded-2xl border p-7 flex flex-col gap-5"
            style={{
              background: "var(--bg)",
              borderColor: "var(--lime)",
              boxShadow: "0 0 0 1px var(--lime), 0 8px 32px rgba(191,245,73,0.12)",
            }}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--muted)" }}>Avec nous</p>
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ background: "var(--lime)", color: "#0d0d0d" }}
                >
                  Recommandé
                </span>
              </div>
              <p className="text-2xl font-black" style={{ color: "var(--text)" }}>Vous grandissez</p>
            </div>
            <ul className="space-y-3">
              {withUs.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs" style={{ color: "var(--muted)" }}>
                  <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "var(--lime)", filter: "brightness(0.7)" }} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
    </section>
  );
}

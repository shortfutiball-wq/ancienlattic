"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

const projects = [
  {
    name: "Restaurant",
    category: "Site web + SEO",
    color: "#f59e0b",
    before: "Tables vides le midi",
    after: "+30% de CA",
  },
  {
    name: "Plombier",
    category: "Site web + Automatisation",
    color: "#3b82f6",
    before: "0 devis en ligne",
    after: "3–4 devis/semaine",
  },
  {
    name: "Avocat",
    category: "SEO local + Ads",
    color: "#8b5cf6",
    before: "Invisible sur Google",
    after: "#1 sur sa ville",
  },
  {
    name: "Architecte",
    category: "Portfolio + SEO",
    color: "#10b981",
    before: "Que du bouche-à-oreille",
    after: "Planning plein 2 mois",
  },
  {
    name: "Fast food",
    category: "Site web + Réseaux",
    color: "#ef4444",
    before: "Pas de présence en ligne",
    after: "+500 commandes/mois",
  },
];

export function VideoSection() {
  return (
    <section id="work" className="py-28 px-10 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>Portfolio</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight" style={{ color: "var(--text)" }}>
              Nos récentes
              <br />
              <span style={{ color: "#c8c8c8" }}>collaborations</span>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed lg:text-right" style={{ color: "var(--muted)" }}>
              Chaque site est conçu de A à Z pour convertir les visiteurs en clients.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group relative rounded-2xl border overflow-hidden"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              {/* Color accent top */}
              <div className="h-1 rounded-t-2xl" style={{ background: p.color }} />

              {/* Gradient bg */}
              <div
                className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(circle at 30% 40%, ${p.color}, transparent 70%)` }}
              />

              {/* Grid dots */}
              <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }} />

              <div className="relative p-5">
                {/* Category */}
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>
                  {p.category}
                </p>

                {/* Name */}
                <p className="font-black text-xl mb-5" style={{ color: "var(--text)" }}>{p.name}</p>

                {/* Before / After */}
                <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--border)" }}>
                  <div className="flex items-center gap-2 px-3 py-2.5 border-b" style={{ borderColor: "var(--border)", background: "white" }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                    <span className="text-xs" style={{ color: "var(--muted)" }}>{p.before}</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2.5" style={{ background: "var(--lime)" }}>
                    <TrendingUp className="w-3.5 h-3.5 shrink-0" style={{ color: "#0d0d0d" }} />
                    <span className="text-xs font-black" style={{ color: "#0d0d0d" }}>{p.after}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

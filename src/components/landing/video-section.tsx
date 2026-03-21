"use client";

import { motion } from "framer-motion";

const projects = [
  { name: "Restaurant", category: "Site web + SEO", color: "#f59e0b" },
  { name: "Plombier", category: "Site web + Automatisation", color: "#3b82f6" },
  { name: "Avocat", category: "SEO local + Ads", color: "#8b5cf6" },
  { name: "Architecte", category: "Portfolio + SEO", color: "#10b981" },
  { name: "Fast food", category: "Site web + Réseaux", color: "#ef4444" },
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
              className="group relative aspect-[4/3] rounded-2xl border overflow-hidden cursor-pointer"
              style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
            >
              {/* Gradient background */}
              <div
                className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at 30% 40%, ${p.color}, transparent 70%)` }}
              />
              {/* Grid dots */}
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.08) 1px, transparent 1px)`,
                backgroundSize: "20px 20px",
              }} />
              {/* Color accent top */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ background: p.color }}
              />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>
                  {p.category}
                </p>
                <p className="font-black text-lg" style={{ color: "var(--text)" }}>{p.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

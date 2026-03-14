"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "I respond to emails while walking my dog now. Sounds ridiculous but it genuinely changed how I work.",
    name: "Jack Roberts",
    role: "Designer, Frido UI",
  },
  {
    quote: "Managing my coding work and developer communities meant constant typing. SMMA agence's speed gives me hours back every week.",
    name: "James Moore",
    role: "Senior Programmer",
  },
  {
    quote: "Consistent voice input across every app instead of relying on spotty built-in features is exactly what I needed.",
    name: "Dave Gleisher",
    role: "Senior Instructor",
  },
];

const CONTAINED_RULE = (
  <div className="max-w-6xl mx-auto">
    <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
  </div>
);

export function Testimonials() {
  return (
    <section className="border-t" style={{ borderColor: "var(--border)" }}>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-10 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>Real talk</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: "var(--text)" }}>
            Meet the people behind
            <br />
            <span style={{ color: "#c0c0c0" }}>SMMA agence&apos;s magic</span>
          </h2>
        </motion.div>
      </div>

      {/* CONTAINED rule above 3 testimonial columns */}
      {CONTAINED_RULE}

      {/* 3 testimonials — column dividers, no boxes */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-10 py-12 flex flex-col gap-6"
              style={{
                borderRight: i < testimonials.length - 1 ? "1px solid rgba(0,0,0,0.09)" : "none",
              }}
            >
              <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--muted)" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0"
                  style={{ background: "var(--border)", color: "var(--text)" }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold" style={{ color: "var(--text)" }}>{t.name}</p>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-width rule at bottom */}
      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
      <div className="pb-16" />
    </section>
  );
}

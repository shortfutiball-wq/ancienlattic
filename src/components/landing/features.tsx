"use client";

import { motion } from "framer-motion";
import { Globe, Shield, MessageSquare } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Works everywhere you work",
    description: "Gmail, Slack, Cursor, ChatGPT. One hotkey, any app. Consistent results everywhere.",
  },
  {
    icon: Shield,
    title: "Private by design",
    description: "Local storage. Private servers. Your data never touches third-party AI.",
  },
  {
    icon: MessageSquare,
    title: "Speak your native language",
    description: "100+ languages supported. Add custom dictionaries and prompts.",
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
    <section className="border-t" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-10 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>How it works</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight" style={{ color: "var(--text)" }}>
              Finish your work in
              <br />
              <span style={{ color: "#c8c8c8" }}>1/5th the time</span>
            </h2>
            <p className="max-w-xs text-sm leading-relaxed lg:text-right" style={{ color: "var(--muted)" }}>
              Press one key. Start talking. Your words appear as clean, professional text instantly.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Full-width rule below header */}
      {FULL_RULE}

      {/* Bento grid */}
      <div className="max-w-6xl mx-auto px-10 pt-12 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 rounded-2xl border p-6"
            style={{ background: "white", borderColor: "var(--border)" }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <div className="w-2 h-2 rounded-full bg-yellow-400" />
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <div className="flex-1 h-6 rounded-md ml-2" style={{ background: "var(--bg-card)" }} />
            </div>
            <div className="space-y-3">
              <div className="rounded-xl p-3 text-xs font-medium max-w-xs" style={{ background: "var(--bg-card)", color: "var(--muted)" }}>
                &ldquo;Can you like like that for me when you get a chance maybe?&rdquo;
              </div>
              <div className="flex justify-end">
                <div className="rounded-xl p-3 text-xs font-medium max-w-xs" style={{ background: "var(--lime)", color: "#0d0d0d" }}>
                  &ldquo;Can you send me that file when you get a chance?&rdquo;
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "var(--lime)" }}>
                <span className="text-xs font-black">G</span>
              </div>
              <div className="flex-1 h-8 rounded-lg border flex items-center px-3" style={{ borderColor: "var(--border)" }}>
                <span className="text-xs" style={{ color: "var(--muted)" }}>Recording…</span>
                <div className="ml-auto w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--lime)" }} />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border p-6 flex flex-col items-center justify-center gap-4"
            style={{ background: "white", borderColor: "var(--border)" }}
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black shadow-md" style={{ background: "var(--lime)", color: "#0d0d0d" }}>
              G
            </div>
            <div className="text-center">
              <p className="font-bold text-sm" style={{ color: "var(--text)" }}>SMMA agence</p>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Voice dictation</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CONTAINED rule above 3 feature columns */}
      {CONTAINED_RULE}

      {/* 3 feature cards — column dividers only */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-10 py-12"
              style={{
                borderRight: i < features.length - 1 ? "1px solid rgba(0,0,0,0.09)" : "none",
              }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--bg-card)" }}>
                <f.icon className="w-5 h-5" style={{ color: "var(--muted)" }} />
              </div>
              <h3 className="font-bold text-sm mb-2" style={{ color: "var(--text)" }}>{f.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  { q: "How much time will I actually save?", a: "Most users report saving 20+ hours per month. Voice input is naturally 3–5x faster than typing, and our AI formatting means you never have to clean up transcripts." },
  { q: "Will this actually work for my workflow?", a: "Yes. It works across every app — browsers, native apps, terminals, everything. One global hotkey activates it anywhere." },
  { q: "How long until I'm faster with voice than typing?", a: "Most people feel comfortable within the first hour. You'll be significantly faster within 1–2 days of regular use." },
  { q: "How does SMMA agence help me write code?", a: "You can dictate comments, commit messages, documentation, and even code snippets. Works natively inside Cursor, VS Code, and any other editor." },
  { q: "What makes SMMA agence different from other voice tools?", a: "Unlike built-in OS dictation, it works everywhere, formats text intelligently, supports custom dictionaries, and never sends data to third-party AI." },
  { q: "Can I dictate in my own language?", a: "Yes — 100+ languages supported with high accuracy. You can also mix languages in the same session." },
  { q: "Is my data private?", a: "Completely. Audio is processed on private servers and never shared. No third-party AI involved." },
  { q: "Which operating systems are supported?", a: "macOS and Windows are fully supported. Linux support is in beta." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b" style={{ borderColor: "var(--border)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="text-sm font-medium group-hover:opacity-70 transition-opacity" style={{ color: "var(--text)" }}>
          {q}
        </span>
        <Plus
          className="w-4 h-4 shrink-0 transition-transform duration-200"
          style={{
            color: open ? "#0d0d0d" : "var(--muted)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="border-t" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-3xl mx-auto px-10 pt-28 pb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black tracking-tight text-center"
          style={{ color: "var(--text)" }}
        >
          Frequently asked questions
        </motion.h2>
      </div>
      {/* Full-width rule below title */}
      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
      <div className="max-w-3xl mx-auto px-10 pt-0 pb-0">
        <div>
          {faqs.map((faq) => (
            <FAQItem key={faq.q} {...faq} />
          ))}
        </div>
      </div>
      {/* Full-width rule at bottom */}
      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
    </section>
  );
}

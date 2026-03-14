"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    label: "Free Forever",
    price: "$0",
    period: "/forever",
    cta: "Get Started →",
    ctaPrimary: false,
    features: [
      "2,000 words per week",
      "Works in any app",
      "AI auto formatting",
      "GDPR compliant",
    ],
  },
  {
    name: "Basic",
    label: "Most Popular",
    price: "$20",
    period: "/month",
    cta: "Get Started →",
    ctaPrimary: true,
    features: [
      "Unlimited usage",
      "Lightning mode: Ultrafast, low latency",
      "Custom transcription formatting",
      "Support for 100+ languages",
      "Agent Mode access: Basic",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-t" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>
      <div className="max-w-6xl mx-auto px-10 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>We like to keep it simple</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: "var(--text)" }}>
            Start writing
            <br />
            <span style={{ color: "#c0c0c0" }}>5x faster today</span>
          </h2>
        </motion.div>
      </div>
      {/* Full-width rule */}
      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
      <div className="max-w-6xl mx-auto px-10 pt-16 pb-28">
        {/* Decorative dots */}
        <div className="relative">
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none select-none hidden lg:block">
            {Array.from({ length: 5 }).map((_, r) => (
              <div key={r} className="flex gap-3 mb-3">
                {Array.from({ length: 4 }).map((_, c) => (
                  <div key={c} className="w-2 h-2 rounded-full bg-black" />
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 rounded-2xl border p-7 flex flex-col gap-5"
                style={{
                  background: plan.ctaPrimary ? "white" : "white",
                  borderColor: plan.ctaPrimary ? "var(--lime)" : "var(--border)",
                  boxShadow: plan.ctaPrimary ? "0 0 0 1px var(--lime), 0 8px 32px rgba(191,245,73,0.12)" : undefined,
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--muted)" }}>{plan.name}</p>
                    {plan.ctaPrimary && (
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-bold"
                        style={{ background: "var(--lime)", color: "#0d0d0d" }}
                      >
                        {plan.label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black" style={{ color: "var(--text)" }}>{plan.price}</span>
                    <span className="text-sm" style={{ color: "var(--muted)" }}>{plan.period}</span>
                  </div>
                </div>

                <Link
                  href="#"
                  className="block text-center py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95"
                  style={
                    plan.ctaPrimary
                      ? { background: "var(--lime)", color: "#0d0d0d" }
                      : { background: "var(--text)", color: "white" }
                  }
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-2.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-xs" style={{ color: "var(--muted)" }}>
                      <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "var(--lime)", filter: "brightness(0.7)" }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none select-none hidden lg:block">
            {Array.from({ length: 5 }).map((_, r) => (
              <div key={r} className="flex gap-3 mb-3">
                {Array.from({ length: 4 }).map((_, c) => (
                  <div key={c} className="w-2 h-2 rounded-full bg-black" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Full-width rule at bottom */}
      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
    </section>
  );
}

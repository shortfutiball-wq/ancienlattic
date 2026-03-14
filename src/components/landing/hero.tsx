"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
              Now Live in Beta
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-6xl md:text-7xl font-black tracking-tight leading-[0.95] mb-6"
              style={{ color: "var(--text)" }}
            >
              Stop typing
              <br />
              <span style={{ color: "#b0b0b0" }}>start talking</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base leading-relaxed mb-10 max-w-md"
              style={{ color: "var(--muted)" }}
            >
              Speak naturally. Get clean, ready-to-send text in any app. Save 20+ hours a month by speaking instead of typing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Link
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold transition-all hover:brightness-105 active:scale-95"
                style={{ background: "var(--lime)", color: "#0d0d0d" }}
              >
                Try SMMA agence Free <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right — dictation widget */}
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
              {/* Top bar */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: "var(--border)" }} />
                  <span className="text-xs font-mono" style={{ color: "var(--muted)" }}>TYPING · 40 WPM</span>
                </div>
                <div
                  className="px-2 py-0.5 rounded text-xs font-bold"
                  style={{ background: "var(--lime)", color: "#0d0d0d" }}
                >
                  VS · SLIM
                </div>
              </div>

              {/* Progress bars */}
              <div className="space-y-3 mb-6">
                <div>
                  <div className="flex justify-between text-xs mb-1" style={{ color: "var(--muted)" }}>
                    <span>VOICE</span><span>100%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "var(--border)" }}>
                    <div className="h-full rounded-full" style={{ background: "var(--lime)", width: "100%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1" style={{ color: "var(--muted)" }}>
                    <span>TYPING</span><span>20%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "var(--border)" }}>
                    <div className="h-full rounded-full bg-black/20" style={{ width: "20%" }} />
                  </div>
                </div>
              </div>

              {/* CONFIRMED FAST label */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>CONFIRMED FAST</div>
                  <div className="text-5xl font-black" style={{ color: "var(--lime)", textShadow: "0 0 40px #bff54940" }}>
                    5x faster
                  </div>
                  <div className="text-xs mt-1" style={{ color: "var(--muted)" }}>by speaking · 20 keystrokes/min</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function VideoSection() {
  return (
    <section className="py-28 px-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>Click to play</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: "var(--text)" }}>
            See how it works
            <br />
            <span style={{ color: "#c0c0c0" }}>in 60 seconds</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="relative rounded-2xl border overflow-hidden aspect-video group cursor-pointer shadow-lg"
          style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
        >
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, #f0f0f0 0%, #e8e8e8 100%)" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-200 shadow-md"
              style={{ background: "var(--text)" }}
            >
              <Play className="w-6 h-6 fill-white text-white ml-1" />
            </div>
          </div>
          {/* Fake app screenshot overlay */}
          <div className="absolute inset-x-12 inset-y-8 rounded-xl border opacity-30" style={{ borderColor: "var(--border)", background: "white" }} />
        </motion.div>
      </div>
    </section>
  );
}

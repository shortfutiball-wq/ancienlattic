"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import Link from "next/link";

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

const plans = [
  {
    name: "Starter",
    price: "490",
    desc: "Idéal pour démarrer votre présence en ligne",
    features: ["Site web haute conversion", "SEO local de base", "Fiche Google Business", "Support email"],
    primary: false,
  },
  {
    name: "Croissance",
    price: "890",
    desc: "Le pack complet pour dominer localement",
    features: ["Tout Starter inclus", "Domination Google Locale", "Automatisation relances clients", "Rapports mensuels", "Support prioritaire"],
    primary: true,
    badge: "Le plus choisi",
  },
  {
    name: "Domination",
    price: "1 490",
    desc: "Pour les ambitions sans limites",
    features: ["Tout Croissance inclus", "Ads Google & Meta pilotés", "Gestion RDV automatisée", "A/B testing continu", "Account manager dédié"],
    primary: false,
  },
];

export function Pricing() {
  return (
    <section className="border-t" style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}>

      {/* Comparison */}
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

      <div className="max-w-6xl mx-auto px-10 pt-12 pb-16">
        <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
          {/* Sans nous */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 rounded-2xl border p-7 flex flex-col gap-5"
            style={{ background: "white", borderColor: "var(--border)" }}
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
              background: "white",
              borderColor: "var(--lime)",
              boxShadow: "0 0 0 1px var(--lime), 0 8px 32px rgba(191,245,73,0.12)",
            }}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--muted)" }}>Avec nous</p>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: "var(--lime)", color: "#0d0d0d" }}>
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

      {/* Pricing */}
      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />

      <div className="max-w-6xl mx-auto px-10 pt-20 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>Tarifs</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight" style={{ color: "var(--text)" }}>
            Simple et transparent,
            <br />
            <span style={{ color: "#c0c0c0" }}>sans surprise</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border p-7 flex flex-col gap-5"
              style={{
                background: "white",
                borderColor: plan.primary ? "var(--lime)" : "var(--border)",
                boxShadow: plan.primary ? "0 0 0 1px var(--lime), 0 8px 32px rgba(191,245,73,0.10)" : undefined,
              }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--muted)" }}>{plan.name}</p>
                  {plan.badge && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: "var(--lime)", color: "#0d0d0d" }}>
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-black" style={{ color: "var(--text)" }}>{plan.price}€</span>
                  <span className="text-sm" style={{ color: "var(--muted)" }}>/mois</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{plan.desc}</p>
              </div>

              <Link
                href="#contact"
                className="block text-center py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95 hover:brightness-105"
                style={
                  plan.primary
                    ? { background: "var(--lime)", color: "#0d0d0d" }
                    : { background: "var(--text)", color: "white" }
                }
              >
                Commencer →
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

        <p className="text-center text-xs mt-8" style={{ color: "var(--muted)" }}>
          Tous les plans incluent l&apos;audit gratuit initial · Aucun engagement · Résiliation possible à tout moment
        </p>
      </div>

      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
    </section>
  );
}

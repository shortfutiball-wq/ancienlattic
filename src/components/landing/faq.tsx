"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Combien de temps faut-il pour être premier sur Google ?",
    a: "En général, les premiers résultats significatifs apparaissent entre 4 et 8 semaines selon votre secteur et votre ville. Pour les villes moyennes, on atteint le top 3 sous 60 jours. Pour les grandes métropoles très concurrentielles, comptez 3 à 4 mois.",
  },
  {
    q: "J'ai déjà un site, pourquoi devrais-je en changer ?",
    a: "Un site qui ne génère pas de demandes de devis est un site qui coûte de l'argent. Nous analysons votre site actuel gratuitement — si la structure, la vitesse ou le copywriting bloquent les conversions, on vous le dit clairement. La plupart des sites existants ne sont pas optimisés pour convertir.",
  },
  {
    q: "C'est quoi concrètement l'automatisation pour mon entreprise ?",
    a: "Concrètement : relance automatique des prospects qui n'ont pas rappelé, confirmation de RDV par SMS, rappel de devis à signer, demande d'avis Google après une intervention. Tout ce que vous faites manuellement et qui prend du temps, on l'automatise.",
  },
  {
    q: "Est-ce que je suis engagé sur le long terme ?",
    a: "Non. Aucun engagement minimum. Nous travaillons mois par mois avec nos clients. Notre modèle repose sur les résultats — si vous ne voyez pas de progression, vous êtes libre de partir. Dans les faits, la plupart de nos clients restent parce que ça fonctionne.",
  },
  {
    q: "Dois-je m'occuper de la technique ou de la mise à jour ?",
    a: "Absolument pas. On gère tout : hébergement, sécurité, mises à jour, modifications de contenu. Vous nous envoyez vos infos (nouvelles photos, changement d'horaires, nouvelle prestation) et on s'occupe du reste sous 24h.",
  },
  {
    q: "Est-ce que ça marche pour un petit commerce local ?",
    a: "C'est exactement pour ça qu'on est fait. Nos meilleurs résultats viennent de plombiers, restaurants, artisans, avocats et commerces de proximité. Plus votre zone géographique est ciblée, plus notre méthode est efficace.",
  },
  {
    q: "Qu'est-ce qui est inclus dans l'offre de base ?",
    a: "Site web haute conversion, optimisation SEO locale complète, fiche Google Business optimisée, et configuration de base de l'automatisation. On discute de votre projet lors de l'audit gratuit et on vous propose exactement ce dont vous avez besoin.",
  },
  {
    q: "Comment l'automatisation me fait-elle gagner de l'argent ?",
    a: "Un prospect qui ne reçoit pas de réponse sous 24h part chez un concurrent. L'automatisation vous garantit que chaque lead est relancé, chaque devis est suivi, chaque client satisfait est invité à laisser un avis. C'est du chiffre d'affaires récupéré sur des opportunités perdues.",
  },
  {
    q: "Pourquoi choisir votre agence plutôt que de le faire moi-même ?",
    a: "Vous pouvez apprendre le SEO, le web design et les automatisations — ça prend 12 à 18 mois. Pendant ce temps, vos concurrents sont déjà en ligne et captent vos clients. Nous, on livre en 2 à 4 semaines avec des méthodes éprouvées sur des dizaines de business locaux.",
  },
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
          Questions fréquentes
        </motion.h2>
      </div>
      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
      <div className="max-w-3xl mx-auto px-10">
        {faqs.map((faq) => (
          <FAQItem key={faq.q} {...faq} />
        ))}
      </div>
      <div className="h-px" style={{ background: "rgba(0,0,0,0.09)" }} />
    </section>
  );
}

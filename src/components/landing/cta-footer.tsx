import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTAFooter() {
  return (
    <div style={{ background: "#566246" }}>
      {/* CTA */}
      <section id="contact" className="relative overflow-hidden px-10 pt-28 pb-20">
        {/* Decorative chevron pattern */}
        <div className="absolute right-0 top-0 bottom-0 w-80 pointer-events-none select-none opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            {Array.from({ length: 7 }).map((_, row) =>
              Array.from({ length: 5 }).map((_, col) => (
                <g key={`${row}-${col}`} transform={`translate(${col * 55 - 20}, ${row * 55 - 20})`}>
                  <rect x="5" y="5" width="35" height="35" fill="none" stroke="#fff" strokeWidth="2" rx="4" />
                  <polyline points="18,5 35,5 35,22" fill="none" stroke="#fff" strokeWidth="2" />
                </g>
              ))
            )}
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
            Audit gratuit · Aucun engagement
          </p>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4 max-w-lg" style={{ color: "#ffffff" }}>
            Prêt à grandir ?
          </h2>
          <p className="text-sm mb-10 max-w-md leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
            Contactez-nous et décrivez-nous votre projet. Audit gratuit, aucun engagement, plan d&apos;action concret.
          </p>

          {/* Contact form */}
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg">
            <input
              type="email"
              placeholder="votre@email.fr"
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#ffffff",
              }}
            />
            <input
              type="tel"
              placeholder="06 XX XX XX XX"
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#ffffff",
              }}
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all hover:brightness-105 active:scale-95 shrink-0"
              style={{ background: "var(--lime)", color: "#0d0d0d" }}
            >
              Recevoir mon audit gratuit <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="mt-4 text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
            Aucun engagement. On vous recontacte pour planifier votre audit.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto">
        <div className="h-px" style={{ background: "rgba(255,255,255,0.1)" }} />
      </div>

      {/* Footer */}
      <footer className="px-10 py-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-6 h-6 rounded-md flex items-center justify-center font-black text-xs"
                style={{ background: "var(--lime)", color: "#0d0d0d" }}
              >
                L
              </div>
              <span className="font-bold text-sm" style={{ color: "#ffffff" }}>Lattic</span>
            </div>
            <p className="text-xs leading-relaxed mb-3" style={{ color: "rgba(255,255,255,0.4)" }}>
              Agence digitale spécialisée dans la croissance des commerces locaux. Sites haute conversion, SEO local, automatisation.
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
              © {new Date().getFullYear()} Lattic. Tous droits réservés.
            </p>
          </div>

          <div className="flex gap-16">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-bold mb-1" style={{ color: "#ffffff" }}>Agence</p>
              {["Services", "Portfolio", "FAQ"].map((l) => (
                <Link key={l} href={`#${l.toLowerCase()}`} className="text-xs hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.4)" }}>{l}</Link>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-bold mb-1" style={{ color: "#ffffff" }}>Légal</p>
              {["Mentions légales", "Politique de confidentialité"].map((l) => (
                <Link key={l} href="#" className="text-xs hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.4)" }}>{l}</Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

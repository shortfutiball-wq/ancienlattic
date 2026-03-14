import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTAFooter() {
  return (
    <div style={{ background: "#0d0d0d" }}>
      {/* CTA */}
      <section className="relative overflow-hidden px-10 pt-28 pb-20">
        {/* Decorative chevron pattern top-right */}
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
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>Now Live in Beta</p>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-10 max-w-lg" style={{ color: "#ffffff" }}>
            Get started today
          </h2>
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95"
            style={{ background: "var(--lime)", color: "#0d0d0d" }}
          >
            Try it Free <ArrowRight className="w-4 h-4" />
          </Link>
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
                G
              </div>
              <span className="font-bold text-sm" style={{ color: "#ffffff" }}>SMMA agence</span>
            </div>
            <p className="text-xs leading-relaxed mb-3" style={{ color: "rgba(255,255,255,0.4)" }}>
              Seamless voice-to-text in any application. Use hotkey to speak instead of type.
            </p>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>
              © Copyright {new Date().getFullYear()} SMMA agence. All rights reserved.
            </p>
          </div>

          <div className="flex gap-16">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-bold mb-1" style={{ color: "#ffffff" }}>About</p>
              {["Pricing", "Blog"].map((l) => (
                <Link key={l} href="#" className="text-xs hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.4)" }}>{l}</Link>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs font-bold mb-1" style={{ color: "#ffffff" }}>Legal</p>
              {["Terms of Service", "Privacy Policy"].map((l) => (
                <Link key={l} href="#" className="text-xs hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.4)" }}>{l}</Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b transition-shadow duration-200"
      style={{
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(16px)",
        borderColor: "var(--border)",
        boxShadow: scrolled ? "0 1px 24px rgba(0,0,0,0.07)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center font-black text-sm"
            style={{ background: "var(--lime)", color: "#0d0d0d" }}
          >
            L
          </div>
          <span className="font-bold text-base" style={{ color: "var(--text)" }}>Lattic</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: "var(--muted)" }}>
          <Link href="#services" className="hover:text-[#0d0d0d] transition-colors">Services</Link>
          <Link href="#work" className="hover:text-[#0d0d0d] transition-colors">Portfolio</Link>
          <Link href="#faq" className="hover:text-[#0d0d0d] transition-colors">FAQ</Link>
        </div>

        {/* CTA */}
        <Link
          href="#contact"
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold transition-all hover:brightness-105 active:scale-95"
          style={{ background: "var(--lime)", color: "#0d0d0d" }}
        >
          Audit gratuit <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </nav>
  );
}

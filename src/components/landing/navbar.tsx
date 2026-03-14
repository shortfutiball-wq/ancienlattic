"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(16px)", borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center font-black text-sm"
            style={{ background: "var(--lime)", color: "#0d0d0d" }}
          >
            G
          </div>
          <span className="font-bold text-base" style={{ color: "var(--text)" }}>SMMA agence</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: "var(--muted)" }}>
          <Link href="#" className="hover:text-[#0d0d0d] transition-colors">Home</Link>
          <Link href="#pricing" className="hover:text-[#0d0d0d] transition-colors">Pricing</Link>
          <Link href="#faq" className="hover:text-[#0d0d0d] transition-colors">FAQ</Link>
        </div>

        {/* Auth */}
        <div className="flex items-center gap-2">
          <Link
            href="#"
            className="hidden md:block px-4 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-black/5"
            style={{ color: "var(--text)" }}
          >
            Sign In
          </Link>
          <Link
            href="#"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold transition-all hover:brightness-105 active:scale-95"
            style={{ background: "var(--lime)", color: "#0d0d0d" }}
          >
            Sign Up <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}

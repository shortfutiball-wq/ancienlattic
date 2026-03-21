"use client";

const logos = ["Le Figaro", "La Provence", "Le Parisien", "Le Point", "Les Échos"];

export function LogoBar() {
  return (
    <section className="py-10 border-y" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-6xl mx-auto px-10">
        <p className="text-center text-xs font-bold uppercase tracking-widest mb-6" style={{ color: "var(--muted)" }}>
          Ils parlent de nous
        </p>
        <div className="flex items-center justify-center gap-10 flex-wrap">
          {logos.map((l) => (
            <span
              key={l}
              className="text-sm font-black uppercase tracking-widest hover:opacity-70 transition-opacity cursor-default"
              style={{ color: "#c0c0c0" }}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

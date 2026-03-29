export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-16 overflow-hidden bg-[#FFFBF5]"
    >
      {/* Blobs décoratifs */}
      <div className="absolute w-[420px] h-[420px] bg-[#F4A261]/20 rounded-[60%_40%_70%_30%/50%_60%_40%_70%] -top-24 -left-32 pointer-events-none" />
      <div className="absolute w-[360px] h-[360px] bg-[#90C27E]/20 rounded-[40%_60%_30%_70%/60%_40%_70%_30%] -bottom-16 -right-20 pointer-events-none" />
      <div className="absolute w-[260px] h-[260px] bg-[#7CC8C0]/15 rounded-[50%] top-1/3 right-[4%] pointer-events-none" />
 
      <div className="relative z-10 flex flex-col items-center">
        {/* Badge */}
        <span className="inline-block bg-[#FFF3E0] text-[#D47C2A] text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide">
          🌻 Tu n'es pas seul(e)
        </span>
 
        {/* Titre */}
        <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.1] max-w-3xl text-[#1A1A1A] tracking-tight mb-5">
          Retrouve ta place{" "}
          <em className="text-[#E76F51] not-italic">dans le monde</em>
        </h1>
 
        {/* Sous-titre */}
        <p className="text-base md:text-lg text-[#666] max-w-lg leading-relaxed mb-10">
          Halyo rassemble associations, activités et communautés pour aider
          ceux qui veulent se resocialiser — à leur rythme, sans pression.
        </p>
 
        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-14">
          <a
            href="#features"
            className="bg-transparent text-[#2D2D2D] text-base font-medium px-8 py-3.5 rounded-full border-2 border-black/15 hover:border-[#E76F51] transition-colors duration-200"
          >
            En savoir plus
          </a>
        </div>
 
        {/* Stats pills */}
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            { val: "1 200+", label: "membres actifs" },
            { val: "80+", label: "associations" },
            { val: "300+", label: "activités / mois" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-2 bg-white border border-black/8 rounded-full px-5 py-2.5 shadow-sm"
            >
              <span className="font-display font-bold text-xl text-[#E76F51]">
                {s.val}
              </span>
              <span className="text-xs text-[#888]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
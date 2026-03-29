export default function CtaSection() {
  return (
    <section
      id="join"
      className="relative py-24 px-6 bg-gradient-to-br from-[#F4A261] via-[#E76F51] to-[#D4533A] text-center overflow-hidden"
    >
      <div className="absolute w-80 h-80 bg-white/10 rounded-[60%_40%_70%_30%/50%_60%_40%_70%] -top-20 -right-20 pointer-events-none" />
      <div className="absolute w-60 h-60 bg-white/10 rounded-[40%_60%_30%_70%/60%_40%_70%_30%] -bottom-16 -left-16 pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
          Prêt(e) à faire le premier pas ?
        </h2>
        <p className="text-white/85 text-base md:text-lg max-w-md mx-auto leading-relaxed mb-10">
          Rejoins Halyo gratuitement et commence à te reconnecter, doucement, sans pression.
        </p>
      </div>
    </section>
  );
}
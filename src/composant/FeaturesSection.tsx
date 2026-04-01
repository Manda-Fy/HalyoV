
const FEATURES = [
  {
    emoji: "🌱",
    bg: "bg-[#E8F5E0]",
    accent: "text-[#4A8C3F]",
    title: "Profil bienveillant",
    desc: "Crée ton espace, partage ce que tu souhaites, avance à ton propre rythme.",
  },
  {
    emoji: "🤝",
    bg: "bg-[#FFF3E0]",
    accent: "text-[#D47C2A]",
    title: "Associations proches",
    desc: "Découvre des associations locales dédiées à la resocialisation et à l'entraide.",
  },
  {
    emoji: "📅",
    bg: "bg-[#E3F0FF]",
    accent: "text-[#3A6EA8]",
    title: "Activités réunies",
    desc: "Retrouve des événements organisés sur Meetup, Facebook, Eventbrite et plus.",
  },
  {
    emoji: "💬",
    bg: "bg-[#F3E8FF]",
    accent: "text-[#7C4DBF]",
    title: "Communauté douce",
    desc: "Des groupes de soutien sans jugement, pour ceux qui veulent se reconnecter.",
  },
];
 
export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-[#E76F51] font-semibold tracking-widest text-xs uppercase mb-2">
          Ce qu'on offre
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight">
          Tout ce qu'il te faut,{" "}
          <em className="text-[#E76F51] not-italic">au même endroit</em>
        </h2>
      </div>
 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className={`${f.bg} rounded-3xl p-7 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-default`}
          >
            <div className="text-4xl mb-4">{f.emoji}</div>
            <h3 className={`font-display text-xl font-bold ${f.accent} mb-2`}>
              {f.title}
            </h3>
            <p className="text-sm text-[#555] leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
 
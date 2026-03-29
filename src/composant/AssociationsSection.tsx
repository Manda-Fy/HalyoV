const ASSOCIATIONS = [
  { name: "Reconnect", city: "Paris", members: 340, tag: "Anxiété sociale", bg: "bg-[#E8F5E0]", accent: "text-[#4A8C3F]" },
  { name: "Liens Vivants", city: "Lyon", members: 210, tag: "Sorties & entraide", bg: "bg-[#FFF3E0]", accent: "text-[#D47C2A]" },
  { name: "Ouvrir les Portes", city: "Marseille", members: 180, tag: "Thérapie de groupe", bg: "bg-[#E3F0FF]", accent: "text-[#3A6EA8]" },
  { name: "Le Cercle", city: "Bordeaux", members: 95, tag: "Confiance en soi", bg: "bg-[#F3E8FF]", accent: "text-[#7C4DBF]" },
  { name: "Réseau Humain", city: "Toulouse", members: 270, tag: "Isolement", bg: "bg-[#FFE8EC]", accent: "text-[#B84060]" },
  { name: "Ensemble Plus", city: "Nantes", members: 150, tag: "Inclusion", bg: "bg-[#E0F7F4]", accent: "text-[#2A8C7C]" },
];

export default function AssociationsSection() {
  return (
    <section id="associations" className="py-24 px-6 bg-[#F5F0E8]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#E76F51] font-semibold tracking-widest text-xs uppercase mb-2">
            Associations
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight">
            Des organisations qui te ressemblent
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ASSOCIATIONS.map((a) => (
            <div
              key={a.name}
              className="bg-white rounded-2xl p-6 border border-black/[0.07] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              <div className="flex justify-between items-start mb-3">
                <div className={`w-12 h-12 rounded-full ${a.bg} flex items-center justify-center font-display font-bold text-xl ${a.accent}`}>
                  {a.name[0]}
                </div>
                <span className="text-xs text-[#888] bg-[#F5F0E8] px-3 py-1 rounded-full">
                  📍 {a.city}
                </span>
              </div>

              <h4 className="font-display text-lg font-bold text-[#1A1A1A] mb-2">
                {a.name}
              </h4>

              <span className={`inline-block ${a.bg} ${a.accent} text-xs font-medium px-3 py-1 rounded-full mb-4`}>
                {a.tag}
              </span>

              <div className="flex justify-between items-center">
                <span className="text-xs text-[#888]">👥 {a.members} membres</span>
                <span className={`text-xs ${a.accent} font-semibold hover:underline cursor-pointer`}>
                  Voir →
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-block border-2 border-[#E76F51] text-[#E76F51] text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#E76F51] hover:text-white transition-all duration-200"
          >
            Voir toutes les associations
          </a>
        </div>
      </div>
    </section>
  );
}
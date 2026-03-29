import { useState } from "react";

type ActivityType = "En ligne" | "Présentiel";

interface Activity {
  title: string;
  date: string;
  platform: string;
  type: ActivityType;
  bg: string;
  accent: string;
}

const ACTIVITIES: Activity[] = [
  { title: "Atelier d'expression libre", date: "02 Avr", platform: "Zoom", type: "En ligne", bg: "bg-[#E3F0FF]", accent: "text-[#3A6EA8]" },
  { title: "Café des timides", date: "12 Avr", platform: "Discord", type: "En ligne", bg: "bg-[#FFF3E0]", accent: "text-[#D47C2A]" },
  { title: "Session bien-être", date: "18 Avr", platform: "Google Meet", type: "En ligne", bg: "bg-[#F3E8FF]", accent: "text-[#7C4DBF]" },
  { title: "Randonnée collective", date: "05 Avr", platform: "Meetup", type: "Présentiel", bg: "bg-[#E8F5E0]", accent: "text-[#4A8C3F]" },
  { title: "Cercle de parole", date: "09 Avr", platform: "Eventbrite", type: "Présentiel", bg: "bg-[#F3E8FF]", accent: "text-[#7C4DBF]" },
  { title: "Pique-nique social", date: "20 Avr", platform: "Meetup", type: "Présentiel", bg: "bg-[#FFE8EC]", accent: "text-[#B84060]" },
];

export default function ActivitiesSection() {
  const [activeTab, setActiveTab] = useState<ActivityType>("En ligne");

  const filtered = ACTIVITIES.filter((a) => a.type === activeTab);

  return (
    <section id="activities" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-[#E76F51] font-semibold tracking-widest text-xs uppercase mb-2">
          Activités
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight mb-6">
          Prochains événements
        </h2>

        <div className="flex gap-2 justify-center flex-wrap">
          {(["En ligne", "Présentiel"] as ActivityType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === tab
                  ? "bg-[#E76F51] text-white shadow-md shadow-orange-200"
                  : "bg-[#F5F0E8] text-[#666] hover:bg-[#EDE8E0]"
              }`}
            >
              {tab === "En ligne" ? "🌐 En ligne" : "📍 Présentiel"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((act) => (
          <div
            key={act.title}
            className={`${act.bg} rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer`}
          >
            <div className="flex justify-between items-center mb-3">
              <span className={`text-xs font-semibold ${act.accent} bg-white/60 px-3 py-1 rounded-full`}>
                {act.platform}
              </span>
              <span className="text-xs text-[#666]">{act.date}</span>
            </div>
            <h4 className={`font-display text-lg font-bold ${act.accent} mb-2`}>
              {act.title}
            </h4>
            <span className="text-xs text-[#777]">
              {act.type === "En ligne" ? "🌐" : "📍"} {act.type}
            </span>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <a
          href="#"
          className="inline-block border-2 border-[#E76F51] text-[#E76F51] text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#E76F51] hover:text-white transition-all duration-200"
        >
          Voir toutes les activités
        </a>
      </div>
    </section>
  );
}
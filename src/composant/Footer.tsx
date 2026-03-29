const FOOTER_LINKS: Record<string, string[]> = {
  Produit: ["Fonctionnalités", "Associations", "Activités", "Communauté"],
  Aide: ["FAQ", "Contact", "Signaler un problème"],
  Légal: ["Conditions d'utilisation", "Confidentialité", "Cookies"],
};

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#aaa] pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F4A261] to-[#E76F51] flex items-center justify-center text-base">
                🌿
              </div>
              <span className="font-display text-xl font-bold text-white">Halyo</span>
            </div>
            <p className="text-sm text-[#777] leading-relaxed">
              Resocialise-toi à ton propre rythme. Un espace doux, sans jugement, pour se reconnecter au monde.
            </p>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h5 className="text-white text-sm font-semibold mb-4 tracking-wide">
                {category}
              </h5>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-[#777] hover:text-[#E76F51] transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#555]">© 2026 Halyo — Tous droits réservés</p>
          <p className="text-xs text-[#555]">Fait avec 🌱 pour ceux qui avancent</p>
        </div>
      </div>
    </footer>
  );
}
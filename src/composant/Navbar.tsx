
import { useState, useEffect } from "react";
 
const NAV_LINKS = [
  { label: "Fonctionnalités", href: "#features" },
  { label: "Associations", href: "#associations" },
  { label: "Activités", href: "#activities" },
];
 
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-10 h-16 flex items-center justify-between transition-all duration-300 ${
        scrolled
          ? "bg-[#FFFBF5]/90 backdrop-blur-md border-b border-black/5 shadow-sm"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <a href="#hero" className="flex items-center gap-2 group">
        <span className="font-display text-xl font-bold text-[#1A1A1A] tracking-tight">
          Halyo
        </span>
      </a>
 
      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm text-[#666] hover:text-[#E76F51] transition-colors duration-200 font-medium"
          >
            {link.label}
          </a>
        ))}
      </div>
 
      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        <span className={`block w-5 h-0.5 bg-[#2D2D2D] transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-5 h-0.5 bg-[#2D2D2D] transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block w-5 h-0.5 bg-[#2D2D2D] transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>
 
      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-[#FFFBF5]/95 backdrop-blur-md border-b border-black/5 px-6 py-4 flex flex-col gap-4 md:hidden shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-[#555] hover:text-[#E76F51] transition-colors font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#join"
            className="text-sm font-semibold text-white bg-[#E76F51] px-5 py-2.5 rounded-full text-center hover:bg-[#D4533A] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Rejoindre
          </a>
        </div>
      )}
    </nav>
  );
}
 
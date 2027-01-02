/* Barre de navigation principale */

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'profil', label: 'Profil' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentActive = activeSection || 'accueil';

  return (
    <header className="site-header">
      <div className="site-header-inner max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-3 sm:gap-6">
        <a
          href="#accueil"
          aria-label="Accueil Idrissa Yaméogo"
          className="font-display font-bold text-lg sm:text-xl tracking-tight text-white no-underline whitespace-nowrap shrink-0"
        >
          Idrissa <span className="text-[#FF6A00]">Yaméogo</span>
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center justify-center gap-5 lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentActive === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 text-sm lg:text-[0.95rem] font-bold whitespace-nowrap shrink-0 no-underline transition-colors duration-150 ${
                  isActive
                    ? 'text-[#FF6A00]'
                    : 'text-[#E5E7EB] hover:text-[#FF6A00]'
                }`}
              >
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center px-4 py-2 rounded-lg border border-[#FF6A00]/65 bg-transparent text-white text-sm font-bold whitespace-nowrap shrink-0 no-underline hover:bg-[#FF6A00] hover:text-[#0D0E12] hover:border-[#FF6A00] transition-colors duration-150"
          >
            Me contacter
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#15171E] border border-white/15 text-white hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="md:hidden border-t border-white/10 bg-[#0D0E12] px-6 py-4 flex flex-col gap-1.5"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentActive === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-sm font-bold no-underline transition-colors ${
                  isActive
                    ? 'bg-[#FF6A00] text-[#0D0E12]'
                    : 'text-[#E5E7EB] hover:bg-white/5 hover:text-[#FF6A00]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

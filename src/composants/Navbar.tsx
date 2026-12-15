/**
 * ============================================================================
 * BARRE DE NAVIGATION — En-tête fixe blanc (clair) / sombre (sombre)
 * Logo IY conservant ses couleurs, onglets textuels noirs bien dessinés sans
 * icônes ni stickers, et bascule Soleil/Lune à droite.
 * ============================================================================
 */

import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'profil', label: 'Profil' },
  { id: 'projets', label: 'Projets' },
  { id: 'competences', label: 'Compétences' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, isDark, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentActive = activeSection || 'profil';

  return (
    <header className="site-header">
      <div className="site-header-inner max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-4">
        {/* Zone 1 : Logo monogramme IY (conserve ses couleurs) */}
        <a
          href="#accueil"
          aria-label="Accueil — Idrissa Yaméogo"
          className="inline-flex items-center no-underline whitespace-nowrap shrink-0 group"
        >
          <BrandMark />
        </a>

        {/* Zone 2 : Onglets textuels sans icônes ni stickers, design noir sur fond blanc */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center justify-center gap-2 lg:gap-3"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentActive === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative px-4 py-2 rounded-xl text-sm lg:text-[0.95rem] font-bold whitespace-nowrap shrink-0 no-underline transition-all duration-150 ${
                  isActive
                    ? 'bg-[#111827] text-[#FFD500] shadow-xs dark:bg-[#FFD500] dark:text-[#111827]'
                    : 'text-[#111827] hover:bg-[#F1F5F9] dark:text-[#F8FAFC] dark:hover:bg-white/10 dark:hover:text-[#FFD500]'
                }`}
              >
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3 : Bascule Soleil / Lune compacte et menu mobile */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F1F5F9] border border-[#CBD5E1] hover:border-[#111827] dark:bg-[#12151D] dark:border-white/15 dark:hover:border-[#FFD500]/60 transition-colors cursor-pointer shrink-0"
          >
            <span
              className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-all ${
                !isDark
                  ? 'bg-[#111827] text-[#FFD500] shadow-xs'
                  : 'text-[#94A3B8]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span
              className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-all ${
                isDark
                  ? 'bg-[#1D2230] border border-[#FFD500] text-[#FFD500]'
                  : 'text-[#475569]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-[#111827] hover:bg-[#111827] hover:text-[#FFD500] dark:bg-[#14171F] dark:border-white/15 dark:text-white dark:hover:border-[#FFD500] dark:hover:text-[#FFD500] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu déroulant mobile */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigation mobile"
          className="md:hidden border-t border-[#E2E8F0] bg-white dark:border-white/12 dark:bg-[#0B0D12] px-5 py-3 flex flex-col gap-1 shadow-xl"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentActive === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold no-underline transition-colors ${
                  isActive
                    ? 'bg-[#111827] text-[#FFD500] dark:bg-[#FFD500] dark:text-[#111827]'
                    : 'text-[#111827] hover:bg-[#F1F5F9] dark:text-[#F1F5F9] dark:hover:bg-white/8 dark:hover:text-[#FFD500]'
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

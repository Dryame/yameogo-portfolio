/**
 * ============================================================================
 * PIED DE PAGE
 * Reprend le design pleine largeur de Compétences (fond noir, accents jaunes)
 * avec le monogramme IY seul à la place du texte « I. Yaméogo ».
 * ============================================================================
 */

import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../donnees/portfolio';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="site-footer">
      {/* Zone supérieure sombre avec courbes décoratives jaunes */}
      <div className="relative overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="pointer-events-none absolute -bottom-2 -left-2 w-20 h-20 opacity-95"
        >
          <path d="M0 120H78C48 90 26 66 0 42V120Z" fill="#FFD500" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="pointer-events-none absolute -bottom-2 -right-2 w-20 h-20 opacity-95"
        >
          <path d="M120 120H42C72 90 94 66 120 42V120Z" fill="#FFD500" />
        </svg>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Logo seul + barre jaune + filière */}
          <div className="flex items-center gap-3.5">
            <a
              href="#accueil"
              aria-label="Accueil"
              className="inline-flex items-center no-underline shrink-0 group"
            >
              <BrandMark />
            </a>
            <span aria-hidden="true" className="w-[2px] h-7 bg-[#FFD500]" />
            <span className="text-sm sm:text-base font-medium text-[#F1F5F9]">
              Élève ingénieur en génie informatique · EPO
            </span>
          </div>

          {/* Coordonnées rapides */}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[#F1F5F9] font-medium no-underline hover:text-[#FFD500] transition-colors"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FFD500] text-[#111827] font-bold text-xs sm:text-sm no-underline hover:bg-white transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Zone inférieure en arrière-plan blanc pleine largeur (s'adapte en mode sombre) */}
      <div className="footer-bottom-band w-full py-3.5">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-center sm:justify-start text-xs sm:text-sm">
          <span className="font-bold text-[#090B0F] dark:text-[#E2E8F0]">
            © 2026 · Ouagadougou, Burkina Faso
          </span>
        </div>
      </div>
    </footer>
  );
}

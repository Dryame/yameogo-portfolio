/* Pied de page */

import { ArrowUp, ArrowUpRight, Github, Mail } from 'lucide-react';
import { PROFILE } from '../donnees/portfolio';

const QUICK_LINKS = [
  { href: '#profil', label: 'Profil' },
  { href: '#competences', label: 'Compétences' },
  { href: '#projets', label: 'Projets' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 py-9 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="space-y-2.5">
          <a
            href="#accueil"
            aria-label="Retour en haut, Idrissa Yaméogo"
            className="inline-block font-display font-bold text-lg text-white no-underline"
          >
            Idrissa <span className="text-[#FF6A00]">Yaméogo</span>
          </a>
          <p className="m-0 text-sm text-[#A1A1AA] max-w-xs leading-relaxed">
            Élève ingénieur en génie informatique à l’École Polytechnique de
            Ouagadougou, passionné par la cybersécurité.
          </p>
        </div>

        <div>
          <h3 className="font-display font-bold text-sm text-white m-0 mb-3">
            Navigation
          </h3>
          <ul className="list-none m-0 p-0 grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[#CBD5E1] no-underline hover:text-[#FF6A00] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start md:items-end gap-3">
          <h3 className="font-display font-bold text-sm text-white m-0">
            Contact et liens
          </h3>
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Envoyer un e-mail"
              className="w-10 h-10 rounded-lg bg-[#15171E] border border-white/10 text-[#E5E7EB] flex items-center justify-center hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF6A00] text-[#0D0E12] font-bold text-xs sm:text-sm no-underline hover:bg-[#FF8533] transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="#accueil"
              aria-label="Remonter en haut de la page"
              title="Remonter en haut"
              className="w-10 h-10 rounded-lg bg-[#15171E] border border-white/10 text-[#FF6A00] flex items-center justify-center hover:bg-[#FF6A00] hover:text-[#0D0E12] transition-colors"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-band py-3.5">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#A1A1AA]">
          <span>© 2026 Idrissa Yaméogo</span>
          <span>Ouagadougou, Burkina Faso</span>
        </div>
      </div>
    </footer>
  );
}

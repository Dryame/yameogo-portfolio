/**
 * ============================================================================
 * SECTION COMPÉTENCES
 * Pleine largeur sur fond noir : filtre d'architecture et 6 cartes à en-tête
 * blanc (texte noir) et corps inférieur noir (vignettes sombres).
 * ============================================================================
 */

import { useState } from 'react';
import {
  Database,
  GraduationCap,
  Layers,
  Monitor,
  Share2,
  ShieldCheck,
  Sigma,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS } from '../donnees/portfolio';

type LayerFilter = 'all' | 'web' | 'sys' | 'data';

const GROUP_META: Record<
  string,
  {
    index: string;
    layer: Exclude<LayerFilter, 'all'>;
    subtitle: string;
    icon: typeof Terminal;
  }
> = {
  Langages: {
    index: '01',
    layer: 'web',
    subtitle: 'Programmation impérative, objet et statistique',
    icon: Terminal,
  },
  Frameworks: {
    index: '02',
    layer: 'web',
    subtitle: 'Architectures web, APIs REST et SPA',
    icon: Layers,
  },
  'Bases de données': {
    index: '03',
    layer: 'web',
    subtitle: 'Modélisation relationnelle et requêtage SQL',
    icon: Database,
  },
  Outils: {
    index: '04',
    layer: 'sys',
    subtitle: 'Versioning, collaboration et conteneurisation',
    icon: Wrench,
  },
  'Réseaux et sécurité': {
    index: '05',
    layer: 'sys',
    subtitle: 'Contrôle d’accès, pare-feu et portails captifs',
    icon: ShieldCheck,
  },
  'Maths et données': {
    index: '06',
    layer: 'data',
    subtitle: 'Statistique, visualisation et modélisation',
    icon: Sigma,
  },
};

const LAYER_TABS: Array<{ id: LayerFilter; label: string; icon: typeof Layers }> = [
  { id: 'all', label: 'Toutes les couches', icon: Layers },
  { id: 'web', label: 'Web & Applicatif', icon: Monitor },
  { id: 'sys', label: 'Réseaux & Outils', icon: Share2 },
  { id: 'data', label: 'Maths & Données', icon: Database },
];

export function Skills() {
  const [activeLayer, setActiveLayer] = useState<LayerFilter>('all');

  const filteredGroups =
    activeLayer === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => GROUP_META[g.name]?.layer === activeLayer);

  return (
    <section
      id="competences"
      className="skills-section py-12 sm:py-16"
    >
      {/* Courbes décoratives jaunes aux angles de la section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -top-2 -left-2 w-24 h-24 opacity-95"
      >
        <path d="M0 0H76C52 38 28 62 0 84V0Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 opacity-95"
      >
        <path d="M0 120H78C48 90 26 66 0 42V120Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 opacity-95"
      >
        <path d="M120 120H42C72 90 94 66 120 42V120Z" fill="#FFD500" />
      </svg>

      {/* Conteneur pleine largeur sans espace inutile autour */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* En-tête + barre de filtre en pilule */}
        <div className="mb-8">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-5">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="w-11 h-11 rounded-xl bg-[#FFD500] text-[#111827] flex items-center justify-center shrink-0"
              >
                <GraduationCap className="w-6 h-6" />
              </span>
              <span aria-hidden="true" className="w-[2px] h-8 bg-[#FFD500]" />
              <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,2.6rem)] tracking-[-0.02em] text-white m-0">
                Compétences
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filtrer par couche d'architecture"
              className="skills-filter-bar flex flex-wrap items-center gap-1 p-1.5 self-start xl:self-auto"
            >
              {LAYER_TABS.map((tab) => {
                const isSelected = activeLayer === tab.id;
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveLayer(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-display font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? 'bg-[#FFD500] text-[#111827] shadow-xs'
                        : 'text-[#E5E7EB] hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <TabIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative h-[1px] bg-white/15">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 w-24 h-[2px] bg-[#FFD500]"
            />
          </div>
        </div>

        {/* Matrice des domaines : 3 colonnes pleine largeur */}
        <div
          className={`grid grid-cols-1 gap-5 ${
            filteredGroups.length === 1
              ? 'max-w-3xl'
              : filteredGroups.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredGroups.map((group) => {
            const meta = GROUP_META[group.name] || {
              index: '00',
              layer: 'web',
              subtitle: '',
              icon: Terminal,
            };
            const Icon = meta.icon;

            return (
              <article
                key={group.name}
                className="skill-domain-card flex flex-col"
              >
                <div className="skill-domain-header px-5 py-4.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-12 h-12 rounded-xl bg-[#FFD500] border border-[#111827]/10 text-[#111827] flex items-center justify-center shrink-0"
                    >
                      <Icon className="w-6 h-6" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-[#111827] text-[#FFD500] dark:bg-[#FFD500] dark:text-[#111827] text-xs font-bold tabular-nums">
                          {meta.index}
                        </span>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-[#090B0F] dark:text-white m-0">
                          {group.name}
                        </h3>
                      </div>
                      <p className="m-0 mt-1 text-[0.94rem] text-[#374151] dark:text-[#CBD5E1] leading-snug">
                        {meta.subtitle}
                      </p>
                      <span
                        aria-hidden="true"
                        className="block w-10 h-[2px] bg-[#FFD500] mt-2.5"
                      />
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#F1F5F9] border border-[#CBD5E1] text-xs sm:text-sm font-bold text-[#111827] dark:bg-[#242731] dark:border-white/15 dark:text-white tabular-nums shrink-0">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="skill-domain-body p-5 sm:p-6 flex-1">
                  <ul className="list-none m-0 p-0 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="skill-item-tile">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

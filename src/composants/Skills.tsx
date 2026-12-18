/* Section Domaines techniques et Pile technologique */

import { useState } from 'react';
import { SKILL_GROUPS } from '../donnees/portfolio';

type LayerFilter = 'all' | 'sec' | 'web' | 'data';

const GROUP_META: Record<
  string,
  {
    layer: Exclude<LayerFilter, 'all'>;
    subtitle: string;
    featured?: boolean;
  }
> = {
  'Cybersécurité & Cryptographie': {
    layer: 'sec',
    subtitle:
      'Chiffrement authentifié, dérivation de clés, infrastructure PKI OpenSSL, canaux TLS/mTLS et contrôle d’accès réseau.',
    featured: true,
  },
  'Développement logiciel & APIs': {
    layer: 'web',
    subtitle: 'Conception d’APIs sécurisées, plateformes web modulaires et services réseau.',
  },
  'Systèmes & Données': {
    layer: 'sec',
    subtitle: 'Modélisation relationnelle, conteneurisation, virtualisation et gestion de code.',
  },
  'Mathématiques & Modélisation': {
    layer: 'data',
    subtitle: 'Simulation probabiliste, analyse statistique et traitement de jeux de données.',
  },
};

const LAYER_TABS: Array<{ id: LayerFilter; label: string }> = [
  { id: 'all', label: 'Tous les domaines' },
  { id: 'sec', label: 'Cybersécurité & Systèmes' },
  { id: 'web', label: 'Développement & APIs' },
  { id: 'data', label: 'Maths & Modélisation' },
];

const CORE_TECH_TILES = [
  { name: 'Java', role: 'Backend', code: 'JV', accent: '#EA580C' },
  { name: 'Spring Boot', role: 'Framework Java', code: 'SB', accent: '#16A34A' },
  { name: 'Python', role: 'Scripting & Data', code: 'PY', accent: '#2563EB' },
  { name: 'FastAPI', role: 'API Python', code: 'FA', accent: '#059669' },
  { name: 'Angular', role: 'Frontend', code: 'NG', accent: '#DC2626' },
  { name: 'TypeScript', role: 'Web typé', code: 'TS', accent: '#1D4ED8' },
  { name: 'PostgreSQL', role: 'Base SQL', code: 'PG', accent: '#0F766E' },
  { name: 'Docker', role: 'Conteneurs', code: 'DK', accent: '#0284C7' },
  { name: 'Git & GitHub', role: 'Versioning', code: 'GH', accent: '#111216' },
];

export function Skills() {
  const [activeLayer, setActiveLayer] = useState<LayerFilter>('all');

  const filteredGroups =
    activeLayer === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => GROUP_META[g.name]?.layer === activeLayer);

  const specialtyGroup = filteredGroups.find(
    (g) => GROUP_META[g.name]?.featured
  );
  const regularGroups = specialtyGroup
    ? filteredGroups.filter((g) => g.name !== specialtyGroup.name)
    : filteredGroups;

  return (
    <div id="competences">
      <section className="skills-section py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 mb-8">
            <h2 className="font-display font-bold text-[clamp(1.85rem,3.4vw,2.55rem)] tracking-[-0.02em] text-white m-0">
              Domaines et compétences
            </h2>

            <div
              role="tablist"
              aria-label="Filtrer par domaine technique"
              className="skills-filter-bar inline-flex flex-wrap gap-1 p-1 self-start xl:self-auto"
            >
              {LAYER_TABS.map((tab) => {
                const isSelected = activeLayer === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveLayer(tab.id)}
                    className={`px-3.5 py-1.5 rounded-md font-display font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#FF6A00] text-[#0D0E12]'
                        : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {specialtyGroup && (
              <article className="skill-specialty-card p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-[0.95fr_1.35fr] gap-5 lg:gap-8 items-center">
                <div className="space-y-2">
                  <span className="block text-xs font-bold text-[#FF6A00]">
                    Future spécialisation souhaitée
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white m-0">
                    {specialtyGroup.name}
                  </h3>
                  <p className="m-0 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {GROUP_META[specialtyGroup.name]?.subtitle}
                  </p>
                </div>

                <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {specialtyGroup.items.map((item) => (
                    <li
                      key={item}
                      className="skill-field-cell skill-field-cell--featured"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )}

            {regularGroups.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-4 ${
                  regularGroups.length === 1
                    ? 'grid-cols-1'
                    : regularGroups.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-3'
                }`}
              >
                {regularGroups.map((group) => {
                  const meta = GROUP_META[group.name] || {
                    layer: 'web',
                    subtitle: '',
                  };

                  return (
                    <article
                      key={group.name}
                      className="skill-domain-card p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <h3 className="font-display font-bold text-xl text-white m-0 mb-2">
                          {group.name}
                        </h3>
                        <p className="m-0 text-sm text-[#A1A1AA] leading-relaxed">
                          {meta.subtitle}
                        </p>
                      </div>

                      <ul className="list-none m-0 p-0 pt-3.5 border-t border-white/10 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <li key={item} className="skill-field-cell">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-label="Pile technologique" className="tech-strip-section py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center mb-7">
            <h3 className="font-display font-bold text-[clamp(1.5rem,2.8vw,2rem)] tracking-[-0.02em] text-[#111216] m-0">
              Pile technologique
            </h3>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
            {CORE_TECH_TILES.map((tech) => (
              <div
                key={tech.name}
                className="tech-stack-tile p-3 flex flex-col items-center justify-center gap-2 text-center"
              >
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-xs text-white"
                  style={{ backgroundColor: tech.accent }}
                >
                  {tech.code}
                </span>
                <div>
                  <span className="block text-xs font-bold text-[#111216] leading-tight">
                    {tech.name}
                  </span>
                  <span className="block text-[11px] text-[#4B5563] mt-0.5">
                    {tech.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* Section Domaines et compétences : globe circuit relié à 4 médaillons et listes ouvertes sur 2 colonnes */

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Code2, Server, ShieldCheck, Sigma, type LucideIcon } from 'lucide-react';
import { SKILL_GROUPS } from '../donnees/portfolio';

interface ConnectorPath {
  id: string;
  d: string;
  dotX: number;
  dotY: number;
  endX: number;
  endY: number;
  active: boolean;
  isHighlighted: boolean;
}

const DOMAIN_META: Record<
  string,
  {
    icon: LucideIcon;
    note?: string;
    angleDeg: number;
  }
> = {
  'Cybersécurité & Cryptographie': {
    icon: ShieldCheck,
    note: 'Future spécialisation souhaitée',
    angleDeg: -50,
  },
  'Développement logiciel & APIs': {
    icon: Code2,
    angleDeg: -17,
  },
  'Systèmes & Données': {
    icon: Server,
    angleDeg: 17,
  },
  'Mathématiques & Modélisation': {
    icon: Sigma,
    angleDeg: 50,
  },
};

/* Cercle central épuré : sphère obsidienne sobre + typographie centrée */
function CircuitGlobe({
  activeGroup,
}: {
  activeGroup?: { name: string; items: string[] };
}) {
  return (
    <div className="skills-globe-stage">
      <div aria-hidden="true" className="skills-globe-halo" />

      {/* Anneau externe segmenté à rotation lente */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <circle
          cx="160"
          cy="160"
          r="152"
          fill="none"
          stroke="rgba(13, 14, 18, 0.14)"
          strokeWidth="1.2"
        />
        <circle
          cx="160"
          cy="160"
          r="146"
          fill="none"
          stroke="#0D0E12"
          strokeWidth="6"
          strokeDasharray="68 28 32 22 92 28"
          strokeLinecap="butt"
          opacity="0.88"
        />
        <circle
          cx="160"
          cy="160"
          r="146"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="4"
          strokeDasharray="34 114 26 114"
          strokeDashoffset="44"
          strokeLinecap="round"
        />
        <circle
          cx="160"
          cy="160"
          r="136"
          fill="none"
          stroke="rgba(255, 106, 0, 0.55)"
          strokeWidth="1.2"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Sphère obsidienne épurée avec filet interne et texte centré */}
      <div className="skills-globe-sphere">
        <div
          aria-hidden="true"
          className="absolute inset-2.5 rounded-full border border-white/10 pointer-events-none"
        />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-5">
          {activeGroup ? (
            <>
              <strong className="font-display font-bold text-[1.08rem] sm:text-[1.18rem] leading-snug text-white">
                {activeGroup.name}
              </strong>
              <span aria-hidden="true" className="w-8 h-[2px] bg-[#FF6A00] rounded-full my-2.5" />
              <span className="text-xs text-[#CBD5E1] tabular-nums">
                {activeGroup.items.length} compétences clés
              </span>
            </>
          ) : (
            <>
              <span className="font-display font-bold text-[1.35rem] sm:text-[1.52rem] leading-[1.14] tracking-[-0.02em] text-white">
                Domaines
                <span className="block text-[#FF6A00] my-0.5">&amp;</span>
                compétences
              </span>
              <span aria-hidden="true" className="w-8 h-[2px] bg-[#FF6A00] rounded-full my-2.5" />
              <span className="text-xs text-[#CBD5E1] tabular-nums">
                {SKILL_GROUPS.length} axes techniques
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* Médaillon circulaire multi-anneaux inspiré du modèle */
function NodeMedallion({
  icon: Icon,
  isActive,
}: {
  icon: LucideIcon;
  isActive: boolean;
}) {
  return (
    <div className="skill-node-medallion">
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <circle
          cx="40"
          cy="40"
          r="37.5"
          fill="none"
          stroke={isActive ? '#FF6A00' : 'rgba(13, 14, 18, 0.2)'}
          strokeWidth="1.2"
        />
        <circle
          cx="40"
          cy="40"
          r="34"
          fill="none"
          stroke={isActive ? '#FF6A00' : '#0D0E12'}
          strokeWidth="2.8"
          strokeDasharray="24 14 14 14 34 14"
          opacity={isActive ? 1 : 0.72}
        />
        <circle
          cx="40"
          cy="40"
          r="30.5"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity={isActive ? 0.95 : 0.55}
        />
      </svg>

      <div className="skill-node-medallion-core">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.9} aria-hidden="true" />
      </div>
    </div>
  );
}

export function Skills() {
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [lines, setLines] = useState<ConnectorPath[]>([]);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const hubRef = useRef<HTMLDivElement | null>(null);
  const badgeRefs = useRef<Record<string, HTMLElement | null>>({});

  /* Relie les points du pourtour droit du globe jusqu'au centre gauche de chaque médaillon */
  const recomputeLines = useCallback(() => {
    const stage = stageRef.current;
    const hub = hubRef.current;
    if (!stage || !hub) return;

    const sRect = stage.getBoundingClientRect();
    const hRect = hub.getBoundingClientRect();
    if (sRect.width === 0 || sRect.height === 0) return;

    const hubCx = hRect.left - sRect.left + hRect.width / 2;
    const hubCy = hRect.top - sRect.top + hRect.height / 2;
    const hubR = hRect.width / 2 - 4;

    const nextLines: ConnectorPath[] = [];
    const fallbackAngles = [-50, -17, 17, 50];

    SKILL_GROUPS.forEach((group, idx) => {
      const badge = badgeRefs.current[group.name];
      if (!badge) return;
      const bRect = badge.getBoundingClientRect();

      const angleDeg = DOMAIN_META[group.name]?.angleDeg ?? fallbackAngles[idx % 4];
      const rad = (angleDeg * Math.PI) / 180;

      const dotX = hubCx + Math.cos(rad) * hubR;
      const dotY = hubCy + Math.sin(rad) * hubR;

      const endX = bRect.left - sRect.left;
      const endY = bRect.top - sRect.top + bRect.height / 2;

      /* Segment oblique puis horizontal propre comme sur le modèle */
      const deltaY = endY - dotY;
      const diagLen = Math.min(Math.abs(deltaY) * 1.05, Math.max(0, endX - dotX - 28));
      const elbowX = dotX + diagLen;

      const d = `M ${dotX} ${dotY} L ${elbowX} ${endY} L ${endX} ${endY}`;
      const isHighlighted = hoveredName === group.name;
      const active = hoveredName === null || isHighlighted;

      nextLines.push({ id: group.name, d, dotX, dotY, endX, endY, active, isHighlighted });
    });

    setStageSize({ w: sRect.width, h: sRect.height });
    setLines(nextLines);
  }, [hoveredName]);

  useLayoutEffect(() => {
    recomputeLines();
    const observer = new ResizeObserver(recomputeLines);
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener('resize', recomputeLines);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', recomputeLines);
    };
  }, [recomputeLines]);

  return (
    <section id="competences" className="skills-section py-14 sm:py-20">
      <div aria-hidden="true" className="skills-subtle-grid" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-10 lg:px-14">
        {/* En-tête centré cohérent avec Projets réalisés */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-display font-bold text-[clamp(1.85rem,3.2vw,2.5rem)] tracking-[-0.02em] leading-[1.08] text-[#0D0E12] m-0">
            Domaines <span className="text-[#FF6A00]">&amp;</span> compétences
          </h2>
          <div aria-hidden="true" className="section-heading-rule">
            <span className="section-heading-diamond" />
          </div>
          <p className="m-0 mt-2.5 text-sm font-semibold text-[#4B5563]">
            {SKILL_GROUPS.length} axes techniques
          </p>
        </div>

        {/* Infographie : globe circuit à gauche | lignes brisées | médaillons + texte 2 colonnes à droite */}
        <div
          ref={stageRef}
          className="relative grid grid-cols-1 lg:grid-cols-[274px_1fr] xl:grid-cols-[306px_1fr] gap-10 lg:gap-20 xl:gap-28 items-center"
        >
          {/* Tracés vectoriels bureau */}
          {stageSize.w > 0 && (
            <svg
              aria-hidden="true"
              width={stageSize.w}
              height={stageSize.h}
              viewBox={`0 0 ${stageSize.w} ${stageSize.h}`}
              className="hidden lg:block pointer-events-none absolute inset-0 z-0 overflow-visible"
            >
              {lines.map((line) => (
                <g key={line.id}>
                  {line.isHighlighted && (
                    <path
                      d={line.d}
                      fill="none"
                      stroke="#FF6A00"
                      strokeWidth={6}
                      opacity={0.18}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                  <path
                    d={line.d}
                    fill="none"
                    stroke={
                      line.isHighlighted
                        ? '#FF6A00'
                        : line.active
                        ? 'rgba(255, 106, 0, 0.72)'
                        : 'rgba(13, 14, 18, 0.18)'
                    }
                    strokeWidth={line.isHighlighted ? 2.5 : line.active ? 1.85 : 1.25}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Pastille lumineuse sur l'anneau du globe */}
                  <circle
                    cx={line.dotX}
                    cy={line.dotY}
                    r={line.isHighlighted ? 8.5 : 7}
                    fill={line.active ? '#FF6A00' : 'rgba(13, 14, 18, 0.25)'}
                    opacity={line.isHighlighted ? 0.26 : line.active ? 0.18 : 0.15}
                  />
                  <circle
                    cx={line.dotX}
                    cy={line.dotY}
                    r={line.isHighlighted ? 5.2 : 4.5}
                    fill={line.active ? '#FF6A00' : '#9CA3AF'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>
          )}

          {/* Cercle central gauche */}
          <div className="relative z-10 flex items-center justify-center">
            <div ref={hubRef}>
              <CircuitGlobe
                activeGroup={
                  hoveredName ? SKILL_GROUPS.find((g) => g.name === hoveredName) : undefined
                }
              />
            </div>
          </div>

          {/* 4 branches droite : médaillon circulaire + texte ouvert en 2 colonnes */}
          <div className="relative z-10 flex flex-col gap-7 sm:gap-8">
            {/* Rail vertical discret sur mobile / tablette */}
            <span aria-hidden="true" className="skills-mobile-rail lg:hidden" />

            {SKILL_GROUPS.map((group) => {
              const meta = DOMAIN_META[group.name] ?? { icon: Code2, angleDeg: 0 };
              const isActive = hoveredName === group.name;
              const isDimmed = hoveredName !== null && !isActive;

              return (
                <article
                  key={group.name}
                  onMouseEnter={() => setHoveredName(group.name)}
                  onMouseLeave={() => setHoveredName(null)}
                  onFocus={() => setHoveredName(group.name)}
                  onBlur={() => setHoveredName(null)}
                  className={`skill-branch-row ${
                    isActive ? 'skill-branch-row--active' : ''
                  } ${isDimmed ? 'skill-branch-row--dimmed' : ''}`}
                >
                  <div
                    ref={(el) => {
                      badgeRefs.current[group.name] = el;
                    }}
                    className="shrink-0"
                  >
                    <NodeMedallion icon={meta.icon} isActive={isActive} />
                  </div>

                  <div className="flex-1 min-w-0">
                    {meta.note && (
                      <span className="block text-[11.5px] font-bold tracking-[0.02em] text-[#FF6A00] mb-0.5">
                        {meta.note}
                      </span>
                    )}
                    <h3 className="font-display font-bold text-[1.15rem] sm:text-[1.28rem] text-[#0D0E12] m-0 leading-snug tracking-[-0.01em]">
                      {group.name}
                    </h3>

                    <div aria-hidden="true" className="skill-branch-underline" />

                    <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13.5px] sm:text-[14px] text-[#374151] leading-snug"
                        >
                          <span aria-hidden="true" className="skill-dot-bullet" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

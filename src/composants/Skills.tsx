/* Section Domaines et compétences (infographie reliée à un disque central) */

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Code2, Server, ShieldCheck, Sigma, type LucideIcon } from 'lucide-react';
import { SKILL_GROUPS } from '../donnees/portfolio';

interface ConnectorLine {
  id: string;
  d: string;
  dotX: number;
  dotY: number;
  active: boolean;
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
    angleDeg: -52,
  },
  'Développement logiciel & APIs': {
    icon: Code2,
    angleDeg: -16,
  },
  'Systèmes & Données': {
    icon: Server,
    angleDeg: 18,
  },
  'Mathématiques & Modélisation': {
    icon: Sigma,
    angleDeg: 52,
  },
};

export function Skills() {
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [lines, setLines] = useState<ConnectorLine[]>([]);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const hubRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  /* Calcule les lignes brisées (diagonale depuis le disque -> horizontale vers chaque capsule) */
  const recomputeLines = useCallback(() => {
    const stage = stageRef.current;
    const hub = hubRef.current;
    if (!stage || !hub) return;

    const sRect = stage.getBoundingClientRect();
    const hRect = hub.getBoundingClientRect();
    if (sRect.width === 0 || sRect.height === 0) return;

    const hubCx = hRect.left - sRect.left + hRect.width / 2;
    const hubCy = hRect.top - sRect.top + hRect.height / 2;
    const hubR = hRect.width / 2 + 12;

    const nextLines: ConnectorLine[] = [];

    SKILL_GROUPS.forEach((group, idx) => {
      const card = cardRefs.current[group.name];
      if (!card) return;
      const cRect = card.getBoundingClientRect();

      const fallbackAngles = [-52, -16, 18, 52];
      const angleDeg = DOMAIN_META[group.name]?.angleDeg ?? fallbackAngles[idx % 4];
      const rad = (angleDeg * Math.PI) / 180;

      const dotX = hubCx + Math.cos(rad) * hubR;
      const dotY = hubCy + Math.sin(rad) * hubR;

      const endX = cRect.left - sRect.left;
      const endY = cRect.top - sRect.top + cRect.height / 2;

      /* Segment oblique à 45° proche du disque puis retour horizontal propre vers la capsule */
      const deltaY = endY - dotY;
      const diagLen = Math.min(Math.abs(deltaY), Math.max(0, endX - dotX - 24));
      const elbowX = dotX + diagLen;
      const elbowY = endY;

      const d = `M ${dotX} ${dotY} L ${elbowX} ${elbowY} L ${endX} ${endY}`;
      const active = hoveredName === null || hoveredName === group.name;

      nextLines.push({ id: group.name, d, dotX, dotY, active });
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

  const activeGroup = hoveredName
    ? SKILL_GROUPS.find((g) => g.name === hoveredName)
    : undefined;

  return (
    <div id="competences">
      <section className="skills-section py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div
            ref={stageRef}
            className="relative grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 lg:gap-24 items-center"
          >
            {/* Liaisons vectorielles sur écran bureau */}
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
                    <path
                      d={line.d}
                      fill="none"
                      stroke={line.active ? '#FF6A00' : 'rgba(255, 255, 255, 0.16)'}
                      strokeWidth={line.active ? 2 : 1.25}
                      opacity={line.active ? 0.92 : 0.45}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx={line.dotX}
                      cy={line.dotY}
                      r={line.active ? 5 : 3.5}
                      fill={line.active ? '#FF6A00' : '#52525B'}
                    />
                  </g>
                ))}
              </svg>
            )}

            {/* Disque central gauche */}
            <div className="relative z-10 flex items-center justify-center">
              <div ref={hubRef} className="skills-hub-wrap">
                <div className="skills-hub-core">
                  {activeGroup ? (
                    <>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#FF6A00] mb-1">
                        Axe 0{SKILL_GROUPS.indexOf(activeGroup) + 1}
                      </span>
                      <h2 className="font-display font-bold text-lg sm:text-xl leading-snug text-white m-0">
                        {activeGroup.name}
                      </h2>
                      <span className="block text-xs text-[#CBD5E1] mt-2">
                        {activeGroup.items.length} compétences clés
                      </span>
                    </>
                  ) : (
                    <>
                      <h2 className="font-display font-bold text-[1.45rem] sm:text-[1.7rem] leading-[1.12] tracking-[-0.02em] text-white m-0">
                        Domaines
                        <span className="block text-[#FF6A00] my-0.5">&amp;</span>
                        compétences
                      </h2>
                      <span className="block text-xs text-[#CBD5E1] mt-2.5">
                        {SKILL_GROUPS.length} axes techniques
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Capsules horizontales empilées à droite */}
            <div className="relative z-10 flex flex-col gap-4 sm:gap-5">
              {SKILL_GROUPS.map((group, index) => {
                const meta = DOMAIN_META[group.name] || { icon: Code2, angleDeg: 0 };
                const Icon = meta.icon;
                const isActive = hoveredName === group.name;
                const isDimmed = hoveredName !== null && !isActive;
                const numberLabel = String(index + 1).padStart(2, '0');

                return (
                  <article
                    key={group.name}
                    ref={(el) => {
                      cardRefs.current[group.name] = el;
                    }}
                    onMouseEnter={() => setHoveredName(group.name)}
                    onMouseLeave={() => setHoveredName(null)}
                    onFocus={() => setHoveredName(group.name)}
                    onBlur={() => setHoveredName(null)}
                    className={`skill-capsule ${
                      meta.note ? 'skill-capsule--featured' : ''
                    } ${isActive ? 'skill-capsule--active' : ''} ${
                      isDimmed ? 'skill-capsule--dimmed' : ''
                    }`}
                  >
                    <span aria-hidden="true" className="skill-capsule-divider" />

                    <div className="skill-capsule-badge">
                      <div className="skill-capsule-badge-inner">
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2} aria-hidden="true" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 py-1">
                      {meta.note && (
                        <span className="block text-[11px] font-bold text-[#FF6A00] mb-0.5">
                          {meta.note}
                        </span>
                      )}
                      <h3 className="font-display font-bold text-base sm:text-lg text-white m-0 leading-snug">
                        {group.name}
                      </h3>
                      <p className="m-0 mt-1 text-xs sm:text-[13.5px] text-[#CBD5E1] leading-relaxed">
                        {group.items.join(' · ')}
                      </p>
                    </div>

                    <span className="skill-capsule-index">{numberLabel}</span>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* Section Projets : architecture réseau en étoile autour d'un noyau central */

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectItem,
} from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

interface TraceLine {
  id: string;
  d: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  active: boolean;
}

function findProject(id: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.id === id);
}

/* Disposition équilibrée autour du noyau central */
const TOP_PROJECT_ID = 'tp-cryptography';
const BOTTOM_PROJECT_ID = 'analyse-multi-sources';
const LEFT_PROJECT_IDS = [
  'fasolock',
  'verrou-cryptographique',
  'portail-captif',
  'serveur-http-statique',
];
const RIGHT_PROJECT_IDS = [
  'ycognicore-cloud',
  'diplochain',
  'fasohack',
  'file-d-attente',
];

function NodeCard({
  project,
  side,
  isHighlighted,
  isDimmed,
  isActive,
  onEnter,
  onLeave,
  cardRef,
}: {
  project: ProjectItem;
  side?: 'top' | 'bottom' | 'left' | 'right';
  isHighlighted: boolean;
  isDimmed: boolean;
  isActive: boolean;
  onEnter: () => void;
  onLeave: () => void;
  cardRef?: (el: HTMLElement | null) => void;
}) {
  const portClass =
    side === 'top'
      ? 'bottom-[-5px] left-1/2 -translate-x-1/2'
      : side === 'bottom'
      ? 'top-[-5px] left-1/2 -translate-x-1/2'
      : side === 'left'
      ? 'right-[-5px] top-1/2 -translate-y-1/2'
      : side === 'right'
      ? 'left-[-5px] top-1/2 -translate-y-1/2'
      : 'hidden';

  return (
    <article
      ref={cardRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className={`project-node-card p-2.5 sm:p-3 flex items-center gap-3 ${
        isActive ? 'project-node-card--active' : ''
      } ${isDimmed ? 'project-node-card--dimmed' : ''} ${
        isHighlighted && !isActive ? 'border-[#FF6A00]/65' : ''
      }`}
    >
      {side && <span aria-hidden="true" className={`project-port-dot ${portClass}`} />}

      <div
        className="relative shrink-0 w-24 h-[68px] sm:w-28 sm:h-[74px] rounded-lg overflow-hidden border border-white/10"
        style={{ backgroundColor: project.imageBg || '#0D0E12' }}
      >
        <ResilientImage
          src={project.image}
          alt={project.title}
          className={`w-full h-full ${
            project.imageFit === 'contain' ? 'object-contain p-1' : 'object-cover'
          }`}
          style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          fallbackLabel={project.title}
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-1">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-bold text-[#FF6A00] truncate">
            {PROJECT_CATEGORIES[project.category]}
          </span>
          <span className="text-[#9CA3AF] truncate hidden sm:inline">{project.type}</span>
        </div>

        <h3 className="font-display font-bold text-[0.95rem] text-white m-0 leading-tight truncate">
          {project.title}
        </h3>

        <p className="m-0 text-[11.5px] text-[#CBD5E1] leading-snug line-clamp-2">
          {project.text}
        </p>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-[10.5px] text-[#9CA3AF] truncate">
            {project.stack.join(' · ')}
          </span>

          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ouvrir le dépôt ${project.title}`}
              className="inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#FF6A00] no-underline hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Dépôt</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#9CA3AF] whitespace-nowrap shrink-0">
              <Lock className="w-2.5 h-2.5" aria-hidden="true" />
              <span>Privé</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [traces, setTraces] = useState<TraceLine[]>([]);
  const [canvasSize, setCanvasSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const hubRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const topProject = findProject(TOP_PROJECT_ID);
  const bottomProject = findProject(BOTTOM_PROJECT_ID);
  const leftProjects = LEFT_PROJECT_IDS.map(findProject).filter(
    (p): p is ProjectItem => Boolean(p)
  );
  const rightProjects = RIGHT_PROJECT_IDS.map(findProject).filter(
    (p): p is ProjectItem => Boolean(p)
  );

  const hoveredProject = hoveredId ? findProject(hoveredId) : undefined;

  /* Calcule les tracés orthogonaux exacts reliant chaque carte au noyau central */
  const recomputeTraces = useCallback(() => {
    const canvas = canvasRef.current;
    const hub = hubRef.current;
    if (!canvas || !hub) return;

    const cRect = canvas.getBoundingClientRect();
    const hRect = hub.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const hubCx = hRect.left - cRect.left + hRect.width / 2;
    const hubCy = hRect.top - cRect.top + hRect.height / 2;
    const hubRadius = hRect.width / 2;

    const nextTraces: TraceLine[] = [];

    const addTrace = (id: string, side: 'top' | 'bottom' | 'left' | 'right') => {
      const el = cardRefs.current[id];
      const project = findProject(id);
      if (!el || !project) return;
      const r = el.getBoundingClientRect();

      let x1 = 0;
      let y1 = 0;
      let x2 = hubCx;
      let y2 = hubCy;
      let d = '';

      if (side === 'top') {
        x1 = r.left - cRect.left + r.width / 2;
        y1 = r.bottom - cRect.top;
        x2 = hubCx;
        y2 = hubCy - hubRadius;
        d = `M ${x1} ${y1} L ${x2} ${y2}`;
      } else if (side === 'bottom') {
        x1 = r.left - cRect.left + r.width / 2;
        y1 = r.top - cRect.top;
        x2 = hubCx;
        y2 = hubCy + hubRadius;
        d = `M ${x1} ${y1} L ${x2} ${y2}`;
      } else if (side === 'left') {
        x1 = r.right - cRect.left;
        y1 = r.top - cRect.top + r.height / 2;
        const dy = y1 - hubCy;
        const elbowX = x1 + (hubCx - hubRadius - x1) * 0.45;
        const targetY = hubCy + Math.max(-78, Math.min(78, dy * 0.48));
        const dxCircle = Math.sqrt(Math.max(0, hubRadius ** 2 - (targetY - hubCy) ** 2));
        x2 = hubCx - dxCircle;
        y2 = targetY;
        d = `M ${x1} ${y1} C ${elbowX} ${y1}, ${elbowX} ${y2}, ${x2} ${y2}`;
      } else {
        x1 = r.left - cRect.left;
        y1 = r.top - cRect.top + r.height / 2;
        const dy = y1 - hubCy;
        const elbowX = x1 - (x1 - (hubCx + hubRadius)) * 0.45;
        const targetY = hubCy + Math.max(-78, Math.min(78, dy * 0.48));
        const dxCircle = Math.sqrt(Math.max(0, hubRadius ** 2 - (targetY - hubCy) ** 2));
        x2 = hubCx + dxCircle;
        y2 = targetY;
        d = `M ${x1} ${y1} C ${elbowX} ${y1}, ${elbowX} ${y2}, ${x2} ${y2}`;
      }

      const active = hoveredId === null || hoveredId === id;

      nextTraces.push({ id, d, startX: x1, startY: y1, endX: x2, endY: y2, active });
    };

    if (topProject) addTrace(topProject.id, 'top');
    if (bottomProject) addTrace(bottomProject.id, 'bottom');
    leftProjects.forEach((p) => addTrace(p.id, 'left'));
    rightProjects.forEach((p) => addTrace(p.id, 'right'));

    setCanvasSize({ w: cRect.width, h: cRect.height });
    setTraces(nextTraces);
  }, [hoveredId]);

  useLayoutEffect(() => {
    recomputeTraces();
    const observer = new ResizeObserver(recomputeTraces);
    if (canvasRef.current) observer.observe(canvasRef.current);
    window.addEventListener('resize', recomputeTraces);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', recomputeTraces);
    };
  }, [recomputeTraces]);

  return (
    <section id="projets" className="projects-section py-12 sm:py-16">
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-8">
          <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.35rem)] tracking-[-0.02em] text-white m-0">
            Projets réalisés
          </h2>
        </div>

        {/* Vue réseau en étoile (Bureau + repli responsive tablette/mobile) */}
        <div>
            {/* Desktop hub-and-spoke ecosystem */}
            <div ref={canvasRef} className="hidden lg:block relative py-2">
              {canvasSize.w > 0 && (
                <svg
                  aria-hidden="true"
                  width={canvasSize.w}
                  height={canvasSize.h}
                  viewBox={`0 0 ${canvasSize.w} ${canvasSize.h}`}
                  className="pointer-events-none absolute inset-0 z-0 overflow-visible"
                >
                  {traces.map((trace) => (
                    <g key={trace.id}>
                      <path
                        d={trace.d}
                        fill="none"
                        stroke={trace.active ? '#FF6A00' : 'rgba(255, 255, 255, 0.22)'}
                        strokeWidth={trace.active ? 2.25 : 1.5}
                        opacity={trace.active ? 1 : 0.65}
                        strokeLinecap="round"
                      />
                      {trace.active && (
                        <>
                          <circle
                            cx={trace.startX}
                            cy={trace.startY}
                            r="4"
                            fill="#FF6A00"
                            stroke="#0D0E12"
                            strokeWidth="2"
                          />
                          <circle
                            cx={trace.endX}
                            cy={trace.endY}
                            r="4.5"
                            fill="#FF6A00"
                            stroke="#0D0E12"
                            strokeWidth="2"
                          />
                        </>
                      )}
                    </g>
                  ))}
                </svg>
              )}

              <div className="relative z-10 flex flex-col items-center gap-6">
                {/* Carte sommet */}
                {topProject && (
                  <div className="w-full max-w-[430px]">
                    <NodeCard
                      project={topProject}
                      side="top"
                      isHighlighted
                      isDimmed={hoveredId !== null && hoveredId !== topProject.id}
                      isActive={hoveredId === topProject.id}
                      onEnter={() => setHoveredId(topProject.id)}
                      onLeave={() => setHoveredId(null)}
                      cardRef={(el) => {
                        cardRefs.current[topProject.id] = el;
                      }}
                    />
                  </div>
                )}

                {/* Rangée principale : 4 projets à gauche | Noyau central | 4 projets à droite */}
                <div className="w-full grid grid-cols-[1fr_264px_1fr] gap-10 xl:gap-12 items-center">
                  <div className="flex flex-col gap-3.5">
                    {leftProjects.map((project) => (
                      <NodeCard
                        key={project.id}
                        project={project}
                        side="left"
                        isHighlighted
                        isDimmed={hoveredId !== null && hoveredId !== project.id}
                        isActive={hoveredId === project.id}
                        onEnter={() => setHoveredId(project.id)}
                        onLeave={() => setHoveredId(null)}
                        cardRef={(el) => {
                          cardRefs.current[project.id] = el;
                        }}
                      />
                    ))}
                  </div>

                  {/* Noyau central redessiné (cadran orbital de précision) */}
                  <div className="flex items-center justify-center">
                    <div ref={hubRef} className="projects-hub-stage">
                      <div aria-hidden="true" className="projects-hub-ring-outer" />

                      {/* Graduations radiales + arcs segmentés en rotation lente */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 260 260"
                        className="pointer-events-none absolute inset-0 w-full h-full hub-orbit-spin"
                      >
                        {Array.from({ length: 24 }).map((_, i) => {
                          const angle = (i * 15 * Math.PI) / 180;
                          const isMajor = i % 3 === 0;
                          const r1 = isMajor ? 114 : 118;
                          const r2 = 123;
                          return (
                            <line
                              key={i}
                              x1={130 + Math.cos(angle) * r1}
                              y1={130 + Math.sin(angle) * r1}
                              x2={130 + Math.cos(angle) * r2}
                              y2={130 + Math.sin(angle) * r2}
                              stroke={isMajor ? '#FF6A00' : 'rgba(255, 255, 255, 0.22)'}
                              strokeWidth={isMajor ? 2 : 1}
                              strokeLinecap="round"
                            />
                          );
                        })}
                        <circle
                          cx="130"
                          cy="130"
                          r="106"
                          fill="none"
                          stroke="#FF6A00"
                          strokeWidth="2.5"
                          strokeDasharray="48 118"
                          strokeLinecap="round"
                          opacity="0.82"
                        />
                      </svg>

                      <div aria-hidden="true" className="projects-hub-ring-inner" />

                      <div className="projects-hub-core">
                        {/* Globe géométrique discret */}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 120 120"
                          className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none"
                        >
                          <circle cx="60" cy="60" r="48" stroke="#FFFFFF" strokeWidth="1" fill="none" />
                          <ellipse cx="60" cy="60" rx="22" ry="48" stroke="#FF6A00" strokeWidth="0.9" fill="none" />
                          <ellipse cx="60" cy="60" rx="48" ry="18" stroke="#FFFFFF" strokeWidth="0.9" fill="none" />
                          <line x1="12" y1="60" x2="108" y2="60" stroke="#FF6A00" strokeWidth="0.7" />
                          <line x1="60" y1="12" x2="60" y2="108" stroke="#FF6A00" strokeWidth="0.7" />
                        </svg>

                        <div className="relative z-10 flex flex-col items-center">
                          {hoveredProject ? (
                            <>
                              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#FF6A00]">
                                {PROJECT_CATEGORIES[hoveredProject.category]}
                              </span>
                              <strong className="block font-display font-bold text-[15px] text-white leading-tight mt-0.5">
                                {hoveredProject.title}
                              </strong>
                              <span aria-hidden="true" className="projects-hub-rule" />
                              <span className="block text-[11px] text-[#CBD5E1] leading-snug">
                                {hoveredProject.stack.join(' · ')}
                              </span>
                            </>
                          ) : (
                            <>
                              <strong className="block font-display font-bold text-[2.25rem] leading-none text-[#FF6A00] tabular-nums">
                                {PROJECTS.length}
                              </strong>
                              <span className="block font-display font-bold text-[14.5px] text-white mt-1">
                                Projets réalisés
                              </span>
                              <span aria-hidden="true" className="projects-hub-rule" />
                              <span className="block text-[10.5px] text-[#CBD5E1] leading-snug">
                                Sécurité · Réseaux
                                <br />
                                Apps · Données
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3.5">
                    {rightProjects.map((project) => (
                      <NodeCard
                        key={project.id}
                        project={project}
                        side="right"
                        isHighlighted
                        isDimmed={hoveredId !== null && hoveredId !== project.id}
                        isActive={hoveredId === project.id}
                        onEnter={() => setHoveredId(project.id)}
                        onLeave={() => setHoveredId(null)}
                        cardRef={(el) => {
                          cardRefs.current[project.id] = el;
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Carte basse */}
                {bottomProject && (
                  <div className="w-full max-w-[430px]">
                    <NodeCard
                      project={bottomProject}
                      side="bottom"
                      isHighlighted
                      isDimmed={hoveredId !== null && hoveredId !== bottomProject.id}
                      isActive={hoveredId === bottomProject.id}
                      onEnter={() => setHoveredId(bottomProject.id)}
                      onLeave={() => setHoveredId(null)}
                      cardRef={(el) => {
                        cardRefs.current[bottomProject.id] = el;
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Version mobile / tablette */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 lg:hidden">
              {PROJECTS.map((project) => (
                <NodeCard
                  key={project.id}
                  project={project}
                  isHighlighted
                  isDimmed={false}
                  isActive={false}
                  onEnter={() => {}}
                  onLeave={() => {}}
                />
              ))}
            </div>
        </div>
      </div>
    </section>
  );
}

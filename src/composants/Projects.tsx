/* Section Projets réalisés : constellation épurée (titre uniquement) autour d'un cadran orbital */

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

interface TraceLine {
  id: string;
  d: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  active: boolean;
  isHighlighted: boolean;
}

function findProject(id: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.id === id);
}

/* Disposition équilibrée des 10 projets autour du cadran central */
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

function ProjectHub({
  hoveredProject,
  hubRef,
  compact = false,
}: {
  hoveredProject?: ProjectItem;
  hubRef?: React.RefObject<HTMLDivElement | null>;
  compact?: boolean;
}) {
  return (
    <div
      ref={hubRef}
      className={`projects-hub-stage ${compact ? 'projects-hub-stage--compact' : ''} ${
        hoveredProject ? 'projects-hub-stage--active' : ''
      }`}
    >
      {/* Cercle externe sobre */}
      <div aria-hidden="true" className="projects-hub-bezel" />

      {/* Anneau intermédiaire pointillé discret */}
      <div aria-hidden="true" className="projects-hub-channel" />

      {/* Médaillon central épuré */}
      <div className="projects-hub-core">

        <div className="relative z-10 flex flex-col items-center px-2">
          {hoveredProject ? (
            <>
              <strong className="block font-display font-bold text-[15px] sm:text-[16px] text-white leading-snug line-clamp-3">
                {hoveredProject.title}
              </strong>
              <span aria-hidden="true" className="projects-hub-divider">
                <span className="projects-hub-divider-gem" />
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF6A00]">
                {hoveredProject.link ? (
                  <>
                    <span>Voir le dépôt</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                    <span className="text-[#CBD5E1]">Projet privé</span>
                  </>
                )}
              </span>
            </>
          ) : (
            <>
              <strong
                className={`block font-display font-bold leading-none text-[#FF6A00] tabular-nums ${
                  compact ? 'text-[2.25rem] sm:text-[2.6rem]' : 'text-[2.9rem]'
                }`}
              >
                {PROJECTS.length}
              </strong>
              <span aria-hidden="true" className="projects-hub-divider">
                <span className="projects-hub-divider-gem" />
              </span>
              <span
                className={`block font-display font-bold text-white leading-tight tracking-[0.01em] ${
                  compact ? 'text-[13.5px] sm:text-[14.5px]' : 'text-[15.5px]'
                }`}
              >
                Projets réalisés
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function NodeCard({
  project,
  side,
  isDimmed,
  isActive,
  onEnter,
  onLeave,
  cardRef,
}: {
  project: ProjectItem;
  side?: 'top' | 'bottom' | 'left' | 'right';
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

  const cardClasses = `project-node-card ${
    isActive ? 'project-node-card--active' : ''
  } ${isDimmed ? 'project-node-card--dimmed' : ''}`;

  const content = (
    <>
      {side && <span aria-hidden="true" className={`project-port-dot ${portClass}`} />}

      <div
        className="project-node-thumb w-20 h-[58px] sm:w-[96px] sm:h-[64px]"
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

      <h3 className="flex-1 min-w-0 font-display font-bold text-[1rem] sm:text-[1.06rem] text-white m-0 leading-snug line-clamp-2 tracking-[0.01em]">
        {project.title}
      </h3>

      {project.link ? (
        <span
          aria-hidden="true"
          className="project-node-action project-node-action--link"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      ) : (
        <span
          aria-label="Projet privé"
          title="Projet privé"
          className="project-node-action project-node-action--private"
        >
          <Lock className="w-3 h-3" aria-hidden="true" />
        </span>
      )}
    </>
  );

  if (project.link) {
    return (
      <a
        ref={(el) => cardRef?.(el)}
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ouvrir le dépôt ${project.title}`}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
        className={cardClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <article
      ref={(el) => cardRef?.(el)}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={cardClasses}
    >
      {content}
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

  /* Calcule les courbes de liaison exactes vers le pourtour du cadran central */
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
      if (!el) return;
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
        const elbowX = x1 + (hubCx - hubRadius - x1) * 0.46;
        const targetY = hubCy + Math.max(-94, Math.min(94, dy * 0.56));
        const dxCircle = Math.sqrt(Math.max(0, hubRadius ** 2 - (targetY - hubCy) ** 2));
        x2 = hubCx - dxCircle;
        y2 = targetY;
        d = `M ${x1} ${y1} C ${elbowX} ${y1}, ${elbowX} ${y2}, ${x2} ${y2}`;
      } else {
        x1 = r.left - cRect.left;
        y1 = r.top - cRect.top + r.height / 2;
        const dy = y1 - hubCy;
        const elbowX = x1 - (x1 - (hubCx + hubRadius)) * 0.46;
        const targetY = hubCy + Math.max(-94, Math.min(94, dy * 0.56));
        const dxCircle = Math.sqrt(Math.max(0, hubRadius ** 2 - (targetY - hubCy) ** 2));
        x2 = hubCx + dxCircle;
        y2 = targetY;
        d = `M ${x1} ${y1} C ${elbowX} ${y1}, ${elbowX} ${y2}, ${x2} ${y2}`;
      }

      const isHighlighted = hoveredId === id;
      const active = hoveredId === null || isHighlighted;

      nextTraces.push({ id, d, startX: x1, startY: y1, endX: x2, endY: y2, active, isHighlighted });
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
    <section id="projets" className="projects-section py-14 sm:py-20">
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-10 lg:px-14">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-display font-bold text-[clamp(1.85rem,3.2vw,2.5rem)] tracking-[-0.02em] text-white m-0">
            Projets réalisés
          </h2>
          <div aria-hidden="true" className="projects-heading-rule">
            <span className="projects-heading-diamond" />
          </div>
        </div>

        {/* Vue constellation sur grand écran (xl+) */}
        <div ref={canvasRef} className="hidden xl:block relative py-2">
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
                  {trace.isHighlighted && (
                    <path
                      d={trace.d}
                      fill="none"
                      stroke="#FF6A00"
                      strokeWidth={6}
                      opacity={0.22}
                      strokeLinecap="round"
                    />
                  )}
                  <path
                    d={trace.d}
                    fill="none"
                    stroke={
                      trace.isHighlighted
                        ? '#FF6A00'
                        : trace.active
                        ? 'rgba(255, 106, 0, 0.56)'
                        : 'rgba(255, 255, 255, 0.14)'
                    }
                    strokeWidth={trace.isHighlighted ? 2.4 : trace.active ? 1.5 : 1.1}
                    strokeLinecap="round"
                  />
                  {trace.active && (
                    <circle
                      cx={trace.endX}
                      cy={trace.endY}
                      r={trace.isHighlighted ? 5.2 : 4}
                      fill="#FF6A00"
                      stroke="#0D0E12"
                      strokeWidth="2"
                    />
                  )}
                </g>
              ))}
            </svg>
          )}

          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Carte sommet */}
            {topProject && (
              <div className="w-full max-w-[360px]">
                <NodeCard
                  project={topProject}
                  side="top"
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

            {/* Rangée centrale : 4 projets à gauche | Cadran orbital | 4 projets à droite */}
            <div className="w-full grid grid-cols-[1fr_296px_1fr] gap-12 2xl:gap-16 items-center">
              <div className="flex flex-col gap-4">
                {leftProjects.map((project) => (
                  <NodeCard
                    key={project.id}
                    project={project}
                    side="left"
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

              <div className="flex items-center justify-center">
                <ProjectHub hoveredProject={hoveredProject} hubRef={hubRef} />
              </div>

              <div className="flex flex-col gap-4">
                {rightProjects.map((project) => (
                  <NodeCard
                    key={project.id}
                    project={project}
                    side="right"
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
              <div className="w-full max-w-[360px]">
                <NodeCard
                  project={bottomProject}
                  side="bottom"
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

        {/* Version mobile / tablette / petit ordinateur : médaillon centré + grille de titres */}
        <div className="xl:hidden flex flex-col items-center gap-8">
          <ProjectHub hoveredProject={hoveredProject} compact />

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {PROJECTS.map((project) => (
              <NodeCard
                key={project.id}
                project={project}
                isDimmed={false}
                isActive={hoveredId === project.id}
                onEnter={() => setHoveredId(project.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

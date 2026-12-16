/**
 * ============================================================================
 * SECTION PROJETS
 * Format compact en grille 4 colonnes sur grand écran : enveloppes sombres
 * réduites et fiches intérieures blanches condensées haute lisibilité.
 * ============================================================================
 */

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Expand,
  ExternalLink,
  FolderGit2,
  LayoutGrid,
  List,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

type ProjectFilter = ProjectCategory | 'all';
type ViewMode = 'bento' | 'index';

const CATEGORY_ORDER: ProjectCategory[] = ['app', 'sec', 'data', 'net'];

const padIndex = (n: number) => String(n).padStart(2, '0');

export function Projects() {
  const [activeTab, setActiveTab] = useState<ProjectFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('bento');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeModalButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const tabs: Array<{ id: ProjectFilter; label: string; count: number }> = [
    { id: 'all', label: 'Tous', count: PROJECTS.length },
    ...CATEGORY_ORDER.map((id) => ({
      id,
      label: PROJECT_CATEGORIES[id],
      count: PROJECTS.filter((p) => p.category === id).length,
    })),
  ];

  const visibleProjects =
    activeTab === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeTab);

  const featuredProject = visibleProjects.find((p) => p.featured) || null;
  const remainingProjects = featuredProject
    ? visibleProjects.filter((p) => p.id !== featuredProject.id)
    : visibleProjects;

  /* Ferme la modale avec Échap, bloque le défilement arrière et gère le focus */
  useEffect(() => {
    if (!selectedProject) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeModalButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [selectedProject]);

  /* Navigation clavier gauche/droite entre les onglets de domaine */
  const handleTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (index + 1) % tabs.length;
      setActiveTab(tabs[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (index + tabs.length - 1) % tabs.length;
      setActiveTab(tabs[prev].id);
      tabRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      id="projets"
      className="projects-section py-10 sm:py-14"
    >
      {/* Courbes décoratives jaunes aux angles de la section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -top-2 -left-2 w-22 h-22 opacity-95"
      >
        <path d="M0 0H76C52 38 28 62 0 84V0Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -left-2 w-22 h-22 opacity-95"
      >
        <path d="M0 120H78C48 90 26 66 0 42V120Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -right-2 w-22 h-22 opacity-95"
      >
        <path d="M120 120H42C72 90 94 66 120 42V120Z" fill="#FFD500" />
      </svg>

      {/* Conteneur pleine largeur */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* En-tête de section + barre de contrôle noire/jaune */}
        <div className="mb-6">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-4">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="w-11 h-11 rounded-xl bg-[#FFD500] text-[#111827] flex items-center justify-center shrink-0"
              >
                <FolderGit2 className="w-6 h-6" />
              </span>
              <span aria-hidden="true" className="w-[2px] h-8 bg-[#FFD500]" />
              <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,2.6rem)] tracking-[-0.02em] text-white m-0">
                Projets
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Onglets de filtre sur fond noir */}
              <div
                role="tablist"
                aria-label="Filtrer les projets par domaine"
                className="project-toolbar-dark flex flex-wrap gap-1 p-1.5"
              >
                {tabs.map((tab, index) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-display font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ${
                        isSelected
                          ? 'bg-[#FFD500] text-[#111827] shadow-xs'
                          : 'text-[#E5E7EB] hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                          isSelected
                            ? 'bg-[#111827] text-[#FFD500]'
                            : 'bg-white/12 text-white'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Sélecteur Galerie / Index sur fond noir */}
              <div
                role="group"
                aria-label="Mode d'affichage des projets"
                className="project-toolbar-dark inline-flex items-center gap-1 p-1.5"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('bento')}
                  aria-pressed={viewMode === 'bento'}
                  title="Vue galerie"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-display font-bold cursor-pointer transition-colors ${
                    viewMode === 'bento'
                      ? 'bg-[#FFD500] text-[#111827] shadow-xs'
                      : 'text-[#E5E7EB] hover:text-white hover:bg-white/10'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Galerie</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  aria-pressed={viewMode === 'index'}
                  title="Vue index technique"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-display font-bold cursor-pointer transition-colors ${
                    viewMode === 'index'
                      ? 'bg-[#FFD500] text-[#111827] shadow-xs'
                      : 'text-[#E5E7EB] hover:text-white hover:bg-white/10'
                  }`}
                >
                  <List className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Index</span>
                </button>
              </div>
            </div>
          </div>

          <div className="relative h-[1px] bg-white/15">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 w-24 h-[2px] bg-[#FFD500]"
            />
          </div>
        </div>

        {/* VUE 1 : GALERIE COMPACTE NOIR, JAUNE & BLANC */}
        {viewMode === 'bento' && (
          <div role="tabpanel" className="space-y-4">
            {/* Projet phare compact */}
            {featuredProject && (
              <article
                onClick={() => setSelectedProject(featuredProject)}
                className="project-featured-shell group p-2.5 sm:p-3 grid grid-cols-1 lg:grid-cols-[0.82fr_1.38fr] gap-3 items-stretch cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl border border-white/15 h-44 sm:h-48 lg:h-auto bg-[#1B1D23]">
                  <ResilientImage
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    fallbackLabel={featuredProject.title}
                  />
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFD500] text-[#111827] font-display font-bold text-xs shadow-sm">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>Projet phare · 01</span>
                  </span>
                </div>

                {/* Fiche blanche compacte */}
                <div className="project-white-panel flex flex-col justify-between p-4 sm:p-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-white/12">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-white">
                        <span
                          aria-hidden="true"
                          className="w-[3px] h-3.5 rounded-full bg-[#FFD500]"
                        />
                        <span>{PROJECT_CATEGORIES[featuredProject.category]}</span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FDE68A] text-[#111827] text-xs font-bold">
                        {featuredProject.type}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl text-[#111827] dark:text-white mb-1">
                        {featuredProject.title}
                      </h3>
                      <p className="m-0 text-[#1F2937] dark:text-[#E2E8F0] text-[0.95rem] leading-snug">
                        {featuredProject.text}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {featuredProject.stack.map((tech) => (
                        <span key={tech} className="project-stack-token">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#E2E8F0] dark:border-white/12 flex flex-wrap items-center justify-between gap-2.5">
                    {featuredProject.link && (
                      <a
                        href={featuredProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFD500] text-[#111827] font-bold text-xs sm:text-sm no-underline hover:bg-[#111827] hover:text-white dark:hover:bg-white dark:hover:text-[#111827] transition-colors"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Accéder au dépôt</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(featuredProject);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#242936] border border-[#111827] dark:border-white/25 text-xs font-bold text-[#111827] dark:text-white hover:bg-[#F1F4F8] dark:hover:bg-[#FFD500] dark:hover:text-[#111827] dark:hover:border-[#FFD500] cursor-pointer transition-colors"
                    >
                      <Expand className="w-3 h-3" aria-hidden="true" />
                      <span>Aperçu</span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Grille dense 4 colonnes sur grand écran : cartes très compactes */}
            <div
              className={`grid grid-cols-1 gap-3.5 ${
                remainingProjects.length === 2
                  ? 'sm:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              }`}
            >
              {remainingProjects.map((project, idx) => {
                const displayNumber = padIndex((featuredProject ? 2 : 1) + idx);

                return (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="project-card-shell group p-2 flex flex-col justify-between gap-2 cursor-pointer"
                  >
                    {/* Cadre visuel réduit */}
                    <div
                      className="relative overflow-hidden rounded-[11px] border border-white/15 h-32 sm:h-34"
                      style={{
                        backgroundColor: project.imageBg || '#1B1D23',
                      }}
                    >
                      <ResilientImage
                        src={project.image}
                        alt={project.title}
                        className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                          project.imageFit === 'contain'
                            ? 'object-contain p-2'
                            : 'object-cover'
                        }`}
                        style={
                          project.imagePosition
                            ? { objectPosition: project.imagePosition }
                            : undefined
                        }
                        fallbackLabel={project.title}
                      />

                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#FFD500] text-[#111827] text-[11px] font-bold tabular-nums shadow-sm">
                        {displayNumber}
                      </span>

                      <span
                        aria-hidden="true"
                        className="absolute top-2 right-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#111827]/85 border border-white/20 text-white group-hover:bg-[#FFD500] group-hover:text-[#111827] group-hover:border-[#FFD500] transition-colors"
                      >
                        <Expand className="w-3 h-3" />
                      </span>
                    </div>

                    {/* Champs compacts haute lisibilité */}
                    <div className="project-white-panel flex-1 flex flex-col justify-between p-3 sm:p-3.5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#E2E8F0] dark:border-white/12">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#111827] dark:text-white">
                            <span
                              aria-hidden="true"
                              className="w-[3px] h-3 rounded-full bg-[#FFD500]"
                            />
                            {PROJECT_CATEGORIES[project.category]}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#FDE68A] text-[#111827] text-[11px] font-bold">
                            {project.type}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display font-bold text-base text-[#111827] dark:text-white mb-0.5 leading-snug truncate">
                            {project.title}
                          </h3>
                          <p className="m-0 text-[#1F2937] dark:text-[#E2E8F0] text-[0.86rem] leading-snug line-clamp-2">
                            {project.text}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {project.stack.map((tech) => (
                            <span key={tech} className="project-stack-token">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 mt-2.5 border-t border-[#E2E8F0] dark:border-white/12 flex items-center justify-between gap-2">
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFD500] text-[#111827] text-xs font-bold no-underline hover:bg-[#111827] hover:text-white dark:hover:bg-white dark:hover:text-[#111827] transition-colors"
                          >
                            <FolderGit2 className="w-3 h-3" aria-hidden="true" />
                            <span>Accéder au dépôt</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F1F4F8] dark:bg-[#242936] border border-[#CBD5E1] dark:border-white/15 text-[11px] font-bold text-[#1F2937] dark:text-[#E2E8F0]">
                            <Lock className="w-3 h-3" aria-hidden="true" />
                            <span>Dépôt privé</span>
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="text-xs font-bold text-[#111827] dark:text-white hover:underline cursor-pointer"
                        >
                          Aperçu →
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* VUE 2 : INDEX TECHNIQUE */}
        {viewMode === 'index' && (
          <div
            role="tabpanel"
            className="project-featured-shell p-2.5 sm:p-3"
          >
            <div className="hidden md:grid grid-cols-[50px_1.2fr_150px_1.3fr_170px] gap-4 px-5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-[#FFD500]">
              <span>N°</span>
              <span>Projet</span>
              <span>Domaine</span>
              <span>Technologies</span>
              <span className="text-right">Dépôt</span>
            </div>

            <div className="project-white-panel overflow-hidden divide-y divide-[#E2E8F0] dark:divide-white/12">
              {visibleProjects.map((project, idx) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="grid grid-cols-1 md:grid-cols-[50px_1.2fr_150px_1.3fr_170px] gap-2 md:gap-4 items-center px-5 py-3 hover:bg-[#F8FAFC] dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <span className="text-xs font-bold text-[#1F2937] dark:text-[#CBD5E1] tabular-nums">
                    {padIndex(idx + 1)}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <strong className="font-display font-bold text-sm sm:text-base text-[#111827] dark:text-white">
                        {project.title}
                      </strong>
                      {project.featured && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FFD500] text-[#111827] text-[10px] font-display font-bold uppercase">
                          Phare
                        </span>
                      )}
                    </div>
                    <p className="m-0 text-xs sm:text-sm text-[#1F2937] dark:text-[#E2E8F0] truncate">
                      {project.text}
                    </p>
                  </div>

                  <div className="text-xs font-bold text-[#111827] dark:text-white">
                    {PROJECT_CATEGORIES[project.category]}
                    <span className="text-[#4B5563] dark:text-[#CBD5E1] font-normal"> · {project.type}</span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {project.stack.map((tech) => (
                      <span key={tech} className="project-stack-token">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="md:text-right">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFD500] text-[#111827] text-xs font-bold no-underline hover:bg-[#111827] hover:text-white dark:hover:bg-white dark:hover:text-[#111827] transition-colors"
                      >
                        <span>Accéder au dépôt</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#374151] dark:text-[#CBD5E1]">
                        <Lock className="w-3 h-3" aria-hidden="true" />
                        <span>Privé</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modale d'aperçu détaillé */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-featured-shell relative w-full max-w-2xl p-3 sm:p-4 space-y-3 shadow-2xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeModalButtonRef}
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Fermer l’aperçu du projet"
              className="absolute top-5 right-5 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#111827]/85 border border-white/25 text-white hover:bg-[#FFD500] hover:text-[#111827] hover:border-[#FFD500] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              className="relative h-60 sm:h-76 rounded-[14px] overflow-hidden border border-white/15"
              style={{
                backgroundColor: selectedProject.imageBg || '#1B1D23',
              }}
            >
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.title}
                className={`w-full h-full ${
                  selectedProject.imageFit === 'contain' ? 'object-contain p-4' : 'object-cover'
                }`}
                style={
                  selectedProject.imagePosition
                    ? { objectPosition: selectedProject.imagePosition }
                    : undefined
                }
                fallbackLabel={selectedProject.title}
              />
            </div>

            <div className="project-white-panel p-5 sm:p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-white/12">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-white">
                  <span
                    aria-hidden="true"
                    className="w-[3px] h-4 rounded-full bg-[#FFD500]"
                  />
                  {PROJECT_CATEGORIES[selectedProject.category]}
                </span>
                <span className="px-3 py-0.5 rounded-full bg-[#FDE68A] text-[#111827] text-xs font-bold">
                  {selectedProject.type}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display font-bold text-2xl text-[#111827] dark:text-white m-0"
              >
                {selectedProject.title}
              </h3>

              <p className="text-[#1F2937] dark:text-[#E2E8F0] text-base leading-relaxed m-0">
                {selectedProject.text}
              </p>

              {selectedProject.details && selectedProject.details.length > 0 && (
                <ul className="m-0 pl-5 space-y-1.5 text-sm text-[#1F2937] dark:text-[#E2E8F0]">
                  {selectedProject.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className="project-stack-token">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-3.5 border-t border-[#E2E8F0] dark:border-white/12 flex flex-wrap items-center gap-3">
                {selectedProject.link ? (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FFD500] text-[#111827] font-bold text-sm no-underline hover:bg-[#111827] hover:text-white dark:hover:bg-white dark:hover:text-[#111827] transition-colors"
                  >
                    <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                    <span>Accéder au dépôt</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F2937] dark:text-[#E2E8F0]">
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    <span>Projet confidentiel ou interne (aucun dépôt public).</span>
                  </span>
                )}

                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white dark:bg-[#242936] border border-[#111827] dark:border-white/25 text-[#111827] dark:text-white font-bold text-sm no-underline hover:bg-[#F1F4F8] dark:hover:bg-[#FFD500] dark:hover:text-[#111827] dark:hover:border-[#FFD500] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Voir la démo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

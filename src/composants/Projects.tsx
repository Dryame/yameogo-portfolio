/* Section Projets (cartes compactes) */

import { useRef, useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

type ProjectFilter = ProjectCategory | 'all';
type ViewMode = 'bento' | 'index';

const CATEGORY_ORDER: ProjectCategory[] = ['sec', 'net', 'app', 'data'];

export function Projects() {
  const [activeTab, setActiveTab] = useState<ProjectFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('bento');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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
    <section id="projets" className="projects-section py-10 sm:py-14">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 mb-6">
          <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.35rem)] tracking-[-0.02em] text-white m-0">
            Projets réalisés
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Filtrer les projets par domaine"
              className="project-toolbar-dark flex flex-wrap gap-1 p-1"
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
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md font-display font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#FF6A00] text-[#0D0E12]'
                        : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        isSelected ? 'text-[#0D0E12]/80' : 'text-[#A1A1AA]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Mode d'affichage des projets"
              className="project-toolbar-dark inline-flex items-center gap-1 p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('bento')}
                aria-pressed={viewMode === 'bento'}
                className={`px-3 py-1 rounded-md text-xs sm:text-sm font-display font-bold cursor-pointer transition-colors ${
                  viewMode === 'bento'
                    ? 'bg-[#FF6A00] text-[#0D0E12]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                }`}
              >
                Galerie
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-pressed={viewMode === 'index'}
                className={`px-3 py-1 rounded-md text-xs sm:text-sm font-display font-bold cursor-pointer transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[#FF6A00] text-[#0D0E12]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                }`}
              >
                Liste
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'bento' && (
          <div
            role="tabpanel"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="project-card-dark group flex flex-col justify-between"
              >
                <div
                  className="relative overflow-hidden h-32 sm:h-36 border-b border-white/8"
                  style={{
                    backgroundColor: project.imageBg || '#1B1D23',
                  }}
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                      project.imageFit === 'contain'
                        ? 'object-contain p-1.5'
                        : 'object-cover'
                    }`}
                    style={
                      project.imagePosition
                        ? { objectPosition: project.imagePosition }
                        : undefined
                    }
                    fallbackLabel={project.title}
                  />
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#A1A1AA]">
                      <span className="font-bold text-[#FF6A00]">
                        {PROJECT_CATEGORIES[project.category]}
                      </span>
                      <span className="truncate">{project.type}</span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-[1rem] text-white mb-1 leading-snug">
                        {project.title}
                      </h3>
                      <p className="m-0 text-xs text-[#CBD5E1] leading-snug line-clamp-2">
                        {project.text}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/8 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#9CA3AF] truncate">
                      {project.stack.join(' · ')}
                    </span>

                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ouvrir le dépôt ${project.title}`}
                        className="inline-flex items-center gap-0.5 text-xs font-bold text-[#FF6A00] no-underline hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Dépôt</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9CA3AF] whitespace-nowrap shrink-0">
                        <Lock className="w-3 h-3" aria-hidden="true" />
                        <span>Privé</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {viewMode === 'index' && (
          <div role="tabpanel" className="project-table-dark">
            <div className="hidden md:grid grid-cols-[1.3fr_150px_1.2fr_120px] gap-4 px-4 py-2.5 bg-[#101218] border-b border-white/10 text-xs font-display font-bold text-[#FF6A00]">
              <span>Solution</span>
              <span>Domaine</span>
              <span>Technologies</span>
              <span className="text-right">Dépôt</span>
            </div>

            <div className="divide-y divide-white/8">
              {visibleProjects.map((project) => (
                <div
                  key={project.id}
                  className="grid grid-cols-1 md:grid-cols-[1.3fr_150px_1.2fr_120px] gap-1.5 md:gap-4 items-center px-4 py-2.5 hover:bg-white/[0.03] transition-colors"
                >
                  <div className="min-w-0">
                    <strong className="block font-display font-bold text-sm text-white">
                      {project.title}
                    </strong>
                    <p className="m-0 text-xs text-[#CBD5E1] truncate">
                      {project.text}
                    </p>
                  </div>

                  <div className="text-xs font-bold text-white">
                    {PROJECT_CATEGORIES[project.category]}
                    <span className="text-[#9CA3AF] font-normal"> · {project.type}</span>
                  </div>

                  <div className="text-xs text-[#CBD5E1]">
                    {project.stack.join(' · ')}
                  </div>

                  <div className="md:text-right">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-xs font-bold text-[#FF6A00] no-underline hover:text-white transition-colors"
                      >
                        <span>Dépôt</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#9CA3AF]">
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
    </section>
  );
}

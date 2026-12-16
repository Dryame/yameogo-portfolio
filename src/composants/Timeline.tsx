/**
 * ============================================================================
 * SECTION PARCOURS & CERTIFICATIONS
 * Arrière-plan blanc (mode clair) ou sombre (mode sombre) avec titres nets :
 * - En haut (disposition horizontale) : Expériences et Formation côte à côte
 *   dans des panneaux sombres à contours blancs.
 * - En bas : Certificats officiels sur 3 colonnes, corps sombre à contour
 *   blanc et zone d'action inférieure blanche pour « Télécharger PDF » / « Voir ».
 * ============================================================================
 */

import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Download,
  Eye,
  FileText,
  GraduationCap,
  LayoutGrid,
  List,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  TIMELINE,
  type CertificationItem,
  type TimelineEntry,
} from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

type TimelineFilter = 'all' | 'exp' | 'edu' | 'cert';
type TimelineView = 'timeline' | 'ledger';

const KIND_LABELS: Record<TimelineEntry['kind'], string> = {
  edu: 'Formation',
  exp: 'Expérience',
};

/** Champ sombre haute lisibilité d'une étape professionnelle ou académique */
function TimelineCard({
  entry,
  withNode = true,
}: {
  entry: TimelineEntry;
  withNode?: boolean;
}) {
  const summaryLine = entry.tasks?.[0];

  return (
    <article
      className={`${
        withNode ? 'timeline-node ' : ''
      }timeline-card px-4 py-3.5`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {entry.logo && (
            <div
              className="shrink-0 w-13 h-10 p-1 bg-white rounded-lg flex items-center justify-center"
              title={entry.org}
            >
              <ResilientImage
                src={entry.logo}
                alt={entry.org}
                width={48}
                height={36}
                className="w-full h-full object-contain"
                fallbackLabel={entry.org}
              />
            </div>
          )}

          <div className="min-w-0">
            <h4 className="font-display font-bold text-[1.03rem] text-white m-0 leading-snug">
              {entry.title}
            </h4>
            <p className="m-0 mt-0.5 text-sm font-medium text-[#E2E8F0]">
              {entry.org}
            </p>
          </div>
        </div>

        <span className="shrink-0 px-3 py-0.5 rounded-full bg-[#FFD500] text-[#111827] text-xs font-bold tabular-nums">
          {entry.date}
        </span>
      </div>

      {summaryLine && (
        <p className="m-0 mt-2.5 pt-2.5 border-t border-white/12 text-[0.95rem] text-[#F8FAFC] leading-relaxed">
          {summaryLine}
        </p>
      )}
    </article>
  );
}

export function Timeline() {
  const [activeTab, setActiveTab] = useState<TimelineFilter>('all');
  const [viewMode, setViewMode] = useState<TimelineView>('timeline');
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeCertButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const eduEntries = TIMELINE.filter((t) => t.kind === 'edu');
  const expEntries = TIMELINE.filter((t) => t.kind === 'exp');

  const visibleLedgerEntries =
    activeTab === 'all'
      ? TIMELINE
      : TIMELINE.filter((entry) => entry.kind === activeTab);

  const tabs: Array<{ id: TimelineFilter; label: string; count: number }> = [
    { id: 'all', label: 'Tout', count: TIMELINE.length + CERTIFICATIONS.length },
    { id: 'exp', label: 'Expériences', count: expEntries.length },
    { id: 'edu', label: 'Formation', count: eduEntries.length },
    { id: 'cert', label: 'Certifications', count: CERTIFICATIONS.length },
  ];

  /* Ferme la visionneuse avec Échap, bloque le défilement arrière et gère le focus */
  useEffect(() => {
    if (!selectedCert) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeCertButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [selectedCert]);

  /* Navigation clavier gauche/droite entre les filtres du parcours */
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
      id="parcours"
      className="timeline-section py-10 sm:py-14"
    >
      {/* Courbes décoratives jaunes aux angles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -top-2 -right-2 w-22 h-22 opacity-95"
      >
        <path d="M120 0H44C68 38 92 62 120 84V0Z" fill="#FFD500" />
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

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* En-tête noir sur fond blanc + barre de filtres claire */}
        <div className="mb-7">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-4">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="w-11 h-11 rounded-xl bg-[#FFD500] border border-[#111827]/15 text-[#111827] flex items-center justify-center shrink-0"
              >
                <GraduationCap className="w-6 h-6" />
              </span>
              <span aria-hidden="true" className="w-[2px] h-8 bg-[#111827] dark:bg-[#FFD500]" />
              <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,2.6rem)] tracking-[-0.02em] text-[#090B0F] dark:text-white m-0">
                Parcours
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="tablist"
                aria-label="Filtrer le parcours"
                className="timeline-toolbar-light flex flex-wrap gap-1 p-1.5"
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
                          ? 'bg-[#111827] text-[#FFD500] dark:bg-[#FFD500] dark:text-[#111827] shadow-xs'
                          : 'text-[#111827] hover:bg-white dark:text-[#E5E7EB] dark:hover:text-white dark:hover:bg-white/10'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                          isSelected
                            ? 'bg-[#FFD500] text-[#111827] dark:bg-[#111827] dark:text-[#FFD500]'
                            : 'bg-white border border-[#CBD5E1] text-[#111827] dark:bg-white/12 dark:border-transparent dark:text-white'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeTab !== 'cert' && (
                <div
                  role="group"
                  aria-label="Mode d'affichage du parcours"
                  className="timeline-toolbar-light inline-flex items-center gap-1 p-1.5"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('timeline')}
                    aria-pressed={viewMode === 'timeline'}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-display font-bold cursor-pointer transition-colors ${
                      viewMode === 'timeline'
                        ? 'bg-[#111827] text-[#FFD500] dark:bg-[#FFD500] dark:text-[#111827] shadow-xs'
                        : 'text-[#111827] hover:bg-white dark:text-[#E5E7EB] dark:hover:text-white dark:hover:bg-white/10'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Chronologie</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('ledger')}
                    aria-pressed={viewMode === 'ledger'}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-display font-bold cursor-pointer transition-colors ${
                      viewMode === 'ledger'
                        ? 'bg-[#111827] text-[#FFD500] dark:bg-[#FFD500] dark:text-[#111827] shadow-xs'
                        : 'text-[#111827] hover:bg-white dark:text-[#E5E7EB] dark:hover:text-white dark:hover:bg-white/10'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Tableau</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="relative h-[1px] bg-[#E2E8F0] dark:bg-white/15">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 w-24 h-[3px] bg-[#FFD500]"
            />
          </div>
        </div>

        {/* STRUCTURE HORIZONTALE : Expériences & Formation côte à côte en haut, Certificats officiels en bas */}
        <div className="space-y-8">
          {/* BLOC SUPÉRIEUR : Expériences et Formation disposés horizontalement */}
          {activeTab !== 'cert' && (
            <>
              {viewMode === 'timeline' && (
                <div
                  className={`grid grid-cols-1 gap-6 items-stretch ${
                    activeTab === 'all' ? 'lg:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {(activeTab === 'all' || activeTab === 'exp') && (
                    <div className="timeline-dark-panel p-5 sm:p-6 flex flex-col">
                      <div className="flex items-center justify-between gap-2 pb-2.5 mb-4 border-b border-white/12">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-[3px] h-5 rounded-full bg-[#FFD500]"
                          />
                          <h3 className="font-display font-bold text-lg sm:text-xl text-white m-0">
                            Expériences
                          </h3>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#1E222E] border border-white/15 text-xs font-bold text-[#FFD500] tabular-nums">
                          {expEntries.length}
                        </span>
                      </div>

                      <div className="timeline-rail space-y-3.5 flex-1">
                        {expEntries.map((entry) => (
                          <TimelineCard key={entry.id} entry={entry} />
                        ))}
                      </div>
                    </div>
                  )}

                  {(activeTab === 'all' || activeTab === 'edu') && (
                    <div className="timeline-dark-panel p-5 sm:p-6 flex flex-col">
                      <div className="flex items-center justify-between gap-2 pb-2.5 mb-4 border-b border-white/12">
                        <div className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-[3px] h-5 rounded-full bg-[#FFD500]"
                          />
                          <h3 className="font-display font-bold text-lg sm:text-xl text-white m-0">
                            Formation
                          </h3>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#1E222E] border border-white/15 text-xs font-bold text-[#FFD500] tabular-nums">
                          {eduEntries.length}
                        </span>
                      </div>

                      <div className="timeline-rail space-y-3.5 flex-1">
                        {eduEntries.map((entry) => (
                          <TimelineCard key={entry.id} entry={entry} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Vue Tableau sombre pleine largeur */}
              {viewMode === 'ledger' && (
                <div className="timeline-dark-panel p-5 sm:p-6">
                  <div className="rounded-xl bg-[#181B23] border-[1.5px] border-white overflow-hidden">
                    <div className="hidden md:grid grid-cols-[125px_1.2fr_1.1fr_110px] gap-3 px-4 py-3 bg-[#0E1016] border-b border-white/12 text-xs font-display font-bold uppercase tracking-wider text-[#FFD500]">
                      <span>Période</span>
                      <span>Intitulé</span>
                      <span>Établissement</span>
                      <span className="text-right">Type</span>
                    </div>

                    <div className="divide-y divide-white/10">
                      {visibleLedgerEntries.map((entry) => (
                        <div
                          key={entry.id}
                          className="grid grid-cols-1 md:grid-cols-[125px_1.2fr_1.1fr_110px] gap-1.5 md:gap-3 items-center px-4 py-3.5 hover:bg-white/[0.04] transition-colors"
                        >
                          <span className="text-xs font-bold text-[#FFD500] tabular-nums">
                            {entry.date}
                          </span>
                          <strong className="font-display font-bold text-[0.96rem] text-white">
                            {entry.title}
                          </strong>
                          <span className="text-sm font-medium text-[#E2E8F0]">
                            {entry.org}
                          </span>
                          <div className="md:text-right">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFD500] text-[#111827] text-xs font-bold">
                              {KIND_LABELS[entry.kind]}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* BLOC INFÉRIEUR : Certificats officiels sur toute la largeur en bas */}
          {(activeTab === 'all' || activeTab === 'cert') && (
            <aside className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#CBD5E1] dark:border-white/15">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FFD500] border border-[#111827]/15 text-[#111827] shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#090B0F] dark:text-white m-0">
                    Certificats officiels
                  </h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-md bg-[#111827] dark:bg-[#1E222E] dark:border dark:border-white/15 text-xs font-bold text-[#FFD500] tabular-nums">
                  {CERTIFICATIONS.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {CERTIFICATIONS.map((cert) => (
                  <article
                    key={cert.id}
                    className="credential-dark-row overflow-hidden flex flex-col justify-between"
                  >
                    {/* Corps supérieur sombre du justificatif */}
                    <div className="p-4 sm:p-5 flex items-start gap-3.5 min-w-0">
                      {/* Vignette document ou icône PDF */}
                      {cert.previewImage ? (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="group shrink-0 w-13 h-13 rounded-xl bg-white p-1 overflow-hidden flex items-center justify-center cursor-pointer"
                          aria-label={`Agrandir ${cert.title}`}
                        >
                          <ResilientImage
                            src={cert.previewImage}
                            alt={cert.title}
                            className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
                            fallbackLabel={cert.title}
                          />
                        </button>
                      ) : (
                        <a
                          href={cert.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Ouvrir le PDF : ${cert.title}`}
                          className="shrink-0 w-13 h-13 rounded-xl bg-[#FFD500] text-[#111827] flex flex-col items-center justify-center gap-0.5 no-underline hover:bg-white transition-colors"
                        >
                          <FileText className="w-5 h-5" aria-hidden="true" />
                          <span className="text-[10px] font-bold uppercase">PDF</span>
                        </a>
                      )}

                      {/* Détails du justificatif */}
                      <div className="min-w-0 flex-1">
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#FFD500]/18 border border-[#FFD500]/55 text-[#FFD500] text-xs font-bold mb-1.5">
                          {cert.kind}
                        </span>

                        <h4 className="font-display font-bold text-[0.98rem] sm:text-[1.03rem] text-white m-0 leading-snug">
                          {cert.title}
                        </h4>

                        <p className="m-0 mt-1 text-xs sm:text-sm font-medium text-[#E2E8F0]">
                          {cert.issuer} | <span className="tabular-nums text-white">{cert.date}</span>
                        </p>
                      </div>
                    </div>

                    {/* Zone d'action inférieure blanche (clair) / ardoise sombre (sombre) */}
                    <div className="px-4 sm:px-5 py-3 bg-white dark:bg-[#1E2432] border-t border-[#E2E8F0] dark:border-white/15 flex justify-end">
                      {cert.documentType === 'pdf' ? (
                        <a
                          href={cert.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFD500] text-[#111827] text-xs sm:text-sm font-bold no-underline hover:bg-[#111827] hover:text-white dark:hover:bg-white dark:hover:text-[#111827] transition-colors"
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                          <span>Télécharger PDF</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFD500] text-[#111827] text-xs sm:text-sm font-bold hover:bg-[#111827] hover:text-white dark:hover:bg-white dark:hover:text-[#111827] transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" aria-hidden="true" />
                          <span>Voir</span>
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Visionneuse modale */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-y-auto max-h-[92vh] rounded-[24px] bg-[#191B22] text-white border border-white/15 p-3 sm:p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeCertButtonRef}
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Fermer le document"
              className="absolute top-5 right-5 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#111827]/85 border border-white/25 text-white hover:bg-[#FFD500] hover:text-[#111827] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {selectedCert.previewImage && (
              <div className="bg-[#0D0F13] rounded-2xl max-h-[66vh] overflow-auto flex items-center justify-center p-4">
                <ResilientImage
                  src={selectedCert.previewImage}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[60vh] object-contain rounded-lg bg-white"
                  fallbackLabel={selectedCert.title}
                />
              </div>
            )}

            <div className="bg-white dark:bg-[#1B202B] text-[#111827] dark:text-white rounded-2xl p-5 sm:p-6 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#374151] dark:text-[#CBD5E1]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFD500] text-[#111827]">
                  {selectedCert.kind}
                </span>
                <span>{selectedCert.issuer}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedCert.date}</span>
              </div>
              <h3
                id="cert-modal-title"
                className="font-display font-bold text-lg sm:text-xl text-[#111827] dark:text-white m-0"
              >
                {selectedCert.title}
              </h3>
              <p className="m-0 text-sm sm:text-base text-[#1F2937] dark:text-[#E2E8F0]">{selectedCert.summary}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

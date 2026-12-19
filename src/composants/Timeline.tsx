/* Section Parcours et certificats */

import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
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

function TimelineRow({ entry }: { entry: TimelineEntry }) {
  const summaryLine = entry.tasks?.[0];

  return (
    <article className="timeline-row px-5 py-4 flex items-start gap-3.5">
      {entry.logo && (
        <div
          className="shrink-0 w-10 h-10 p-1.5 bg-[#F5F5F7] rounded-lg border border-black/8 flex items-center justify-center mt-0.5"
          title={entry.org}
        >
          <ResilientImage
            src={entry.logo}
            alt={entry.org}
            width={40}
            height={40}
            className="w-full h-full object-contain"
            fallbackLabel={entry.org}
          />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3">
          <h4 className="font-display font-bold text-[0.98rem] text-[#111216] m-0 leading-snug">
            {entry.title}
          </h4>
          <span className="shrink-0 text-xs font-bold text-[#FF6A00] tabular-nums whitespace-nowrap">
            {entry.date}
          </span>
        </div>

        <p className="m-0 mt-0.5 text-xs font-semibold text-[#4B5563]">
          {entry.org}
        </p>

        {summaryLine && (
          <p className="m-0 mt-1.5 text-xs sm:text-[0.82rem] text-[#374151] leading-relaxed">
            {summaryLine}
          </p>
        )}
      </div>
    </article>
  );
}

export function Timeline() {
  const [activeTab, setActiveTab] = useState<TimelineFilter>('all');
  const [viewMode, setViewMode] = useState<TimelineView>('timeline');
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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
    { id: 'cert', label: 'Certificats', count: CERTIFICATIONS.length },
  ];

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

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
    <section id="parcours" className="timeline-section py-12 sm:py-16">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.4rem)] tracking-[-0.02em] text-[#111216] m-0">
              Parcours et certificats
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Filtrer le parcours"
              className="timeline-toolbar-light flex flex-wrap gap-1 p-1"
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
                        : 'text-[#374151] hover:text-[#111216] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        isSelected ? 'text-[#0D0E12]/80' : 'text-[#6B7280]'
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
                className="timeline-toolbar-light inline-flex items-center gap-1 p-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('timeline')}
                  aria-pressed={viewMode === 'timeline'}
                  className={`px-3 py-1 rounded-md text-xs sm:text-sm font-display font-bold cursor-pointer transition-colors ${
                    viewMode === 'timeline'
                      ? 'bg-[#111216] text-white'
                      : 'text-[#374151] hover:text-[#111216] hover:bg-[#F5F5F7]'
                  }`}
                >
                  Détail
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('ledger')}
                  aria-pressed={viewMode === 'ledger'}
                  className={`px-3 py-1 rounded-md text-xs sm:text-sm font-display font-bold cursor-pointer transition-colors ${
                    viewMode === 'ledger'
                      ? 'bg-[#111216] text-white'
                      : 'text-[#374151] hover:text-[#111216] hover:bg-[#F5F5F7]'
                  }`}
                >
                  Tableau
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-7">
          {activeTab !== 'cert' && (
            <>
              {viewMode === 'timeline' && (
                <div
                  className={`grid grid-cols-1 gap-5 items-stretch ${
                    activeTab === 'all' ? 'lg:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {(activeTab === 'all' || activeTab === 'exp') && (
                    <div className="timeline-panel-white flex flex-col overflow-hidden">
                      <div className="px-5 py-3.5 bg-[#FAFAFA] border-b border-black/8 flex items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#111216] m-0">
                          Expériences
                        </h3>
                        <span className="text-xs font-bold text-[#6B7280] tabular-nums">
                          {expEntries.length} postes
                        </span>
                      </div>

                      <div className="divide-y divide-black/7 flex-1">
                        {expEntries.map((entry) => (
                          <TimelineRow key={entry.id} entry={entry} />
                        ))}
                      </div>
                    </div>
                  )}

                  {(activeTab === 'all' || activeTab === 'edu') && (
                    <div className="timeline-panel-white flex flex-col overflow-hidden">
                      <div className="px-5 py-3.5 bg-[#FAFAFA] border-b border-black/8 flex items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#111216] m-0">
                          Formation
                        </h3>
                        <span className="text-xs font-bold text-[#6B7280] tabular-nums">
                          {eduEntries.length} étapes
                        </span>
                      </div>

                      <div className="divide-y divide-black/7 flex-1">
                        {eduEntries.map((entry) => (
                          <TimelineRow key={entry.id} entry={entry} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {viewMode === 'ledger' && (
                <div className="timeline-panel-white overflow-hidden">
                  <div className="hidden md:grid grid-cols-[125px_1.2fr_1.1fr_100px] gap-3 px-5 py-3 bg-[#111216] text-xs font-display font-bold text-[#FF6A00]">
                    <span>Période</span>
                    <span>Intitulé</span>
                    <span>Établissement</span>
                    <span className="text-right">Type</span>
                  </div>

                  <div className="divide-y divide-black/8">
                    {visibleLedgerEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="grid grid-cols-1 md:grid-cols-[125px_1.2fr_1.1fr_100px] gap-1 md:gap-3 items-center px-5 py-3 hover:bg-[#FAFAFA] transition-colors"
                      >
                        <span className="text-xs font-bold text-[#FF6A00] tabular-nums">
                          {entry.date}
                        </span>
                        <strong className="font-display font-bold text-sm text-[#111216]">
                          {entry.title}
                        </strong>
                        <span className="text-xs sm:text-sm font-medium text-[#4B5563]">
                          {entry.org}
                        </span>
                        <div className="md:text-right">
                          <span className="text-xs font-bold text-[#111216]">
                            {KIND_LABELS[entry.kind]}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {(activeTab === 'all' || activeTab === 'cert') && (
            <aside className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-black/10">
                <h3 className="font-display font-bold text-lg text-[#111216] m-0">
                  Certificats et attestations
                </h3>
                <span className="text-xs font-bold text-[#6B7280] tabular-nums">
                  {CERTIFICATIONS.length} documents
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {CERTIFICATIONS.map((cert) => (
                  <article
                    key={cert.id}
                    className="credential-white-card flex flex-col sm:flex-row items-stretch"
                  >
                    {cert.previewImage && (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        aria-label={`Agrandir ${cert.title}`}
                        className="group relative w-full sm:w-44 h-40 sm:h-auto bg-[#111216] border-b sm:border-b-0 sm:border-r border-black/8 shrink-0 cursor-pointer p-2.5 flex items-center justify-center overflow-hidden"
                      >
                        <ResilientImage
                          src={cert.previewImage}
                          alt={cert.title}
                          className="w-full h-full object-contain rounded transition-transform duration-200 group-hover:scale-105"
                          fallbackLabel={cert.title}
                        />
                      </button>
                    )}

                    <div className="flex-1 min-w-0 p-4 sm:p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span className="text-[#FF6A00]">{cert.kind}</span>
                          <span className="text-[#6B7280] tabular-nums">{cert.date}</span>
                        </div>

                        <h4 className="font-display font-bold text-base text-[#111216] m-0 leading-snug">
                          {cert.title}
                        </h4>

                        <p className="m-0 text-xs sm:text-[0.82rem] text-[#4B5563] leading-relaxed">
                          {cert.summary}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-black/8 flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-[#111216] truncate">
                          {cert.issuer}
                        </span>

                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="px-3 py-1.5 rounded-md bg-[#111216] text-white text-xs font-bold hover:bg-[#FF6A00] hover:text-[#0D0E12] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Consulter
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </aside>
          )}
        </div>
      </div>

      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-[#15171E] text-white border border-white/15 p-3 sm:p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Fermer le document"
              className="absolute top-5 right-5 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0D0E12]/90 border border-white/25 text-white hover:bg-[#FF6A00] hover:text-[#0D0E12] hover:border-[#FF6A00] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selectedCert.previewImage && (
              <div className="bg-[#0D0E12] rounded-lg max-h-[68vh] overflow-auto flex items-center justify-center p-3">
                <ResilientImage
                  src={selectedCert.previewImage}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[62vh] object-contain rounded bg-white"
                  fallbackLabel={selectedCert.title}
                />
              </div>
            )}

            <div className="bg-white text-[#111216] rounded-lg p-4 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#4B5563]">
                <span className="text-[#FF6A00]">{selectedCert.kind}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedCert.issuer}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedCert.date}</span>
              </div>
              <h3
                id="cert-modal-title"
                className="font-display font-bold text-base sm:text-lg text-[#111216] m-0"
              >
                {selectedCert.title}
              </h3>
              <p className="m-0 text-xs sm:text-sm text-[#374151]">{selectedCert.summary}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* Parcours subdivisé en 3 sections distinctes : Formation, Expériences et Certificats */

import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  ChevronRight,
  GraduationCap,
  Landmark,
  Megaphone,
  Trophy,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  TIMELINE,
  type CertificationItem,
} from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

const SUB_SECTIONS = [
  { id: 'formation', label: 'Formation' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'certificats', label: 'Certificats' },
];

export function Timeline() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  /* Ordre chronologique pour donner un vrai sens aux numéros 01, 02, 03 */
  const eduEntries = TIMELINE.filter((t) => t.kind === 'edu').slice().reverse();
  const expEntries = TIMELINE.filter((t) => t.kind === 'exp').slice().reverse();

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <div id="parcours">
      {/* Navigation rapide vers les 3 sous-sections */}
      <div className="parcours-subnav py-5">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display font-bold text-[clamp(1.65rem,2.8vw,2.2rem)] tracking-[-0.02em] text-[#111216] m-0">
            Parcours et certificats
          </h2>
          <nav
            aria-label="Sous-sections du parcours"
            className="flex flex-wrap items-center gap-2"
          >
            {SUB_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-3.5 py-1.5 rounded-md bg-white border border-black/12 text-xs sm:text-sm font-bold text-[#111216] no-underline hover:bg-[#FF6A00] hover:border-[#FF6A00] hover:text-[#0D0E12] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* SECTION 1 : FORMATION — Cartes sombres compactes à languettes orange */}
      <section id="formation" className="formation-section py-10 sm:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-10 lg:px-14">
          <div className="text-center mb-7">
            <h3 className="font-display font-bold text-[clamp(1.65rem,2.8vw,2.2rem)] tracking-[-0.02em] text-[#111216] m-0">
              Formation
            </h3>
            <div aria-hidden="true" className="section-heading-rule">
              <span className="section-heading-diamond" />
            </div>
            <span className="block mt-2 text-xs sm:text-sm font-semibold text-[#4B5563]">
              Cursus académique ({eduEntries.length} étapes)
            </span>
          </div>

          <div className="max-w-[980px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {eduEntries.map((entry, index) => {
              const stepNumber = String(index + 1).padStart(2, '0');
              return (
                <div key={entry.id} className="formation-tab-shell flex flex-col">
                  <span aria-hidden="true" className="formation-tab-top" />
                  <span aria-hidden="true" className="formation-tab-bottom" />

                  <article className="formation-tab-card flex-1 px-4 py-4 flex flex-col items-center text-center justify-between gap-2.5">
                    <div className="flex flex-col items-center gap-2">
                      {entry.logo ? (
                        <div className="w-11 h-11 p-1.5 rounded-xl bg-white border border-black/10 flex items-center justify-center">
                          <ResilientImage
                            src={entry.logo}
                            alt={entry.org}
                            width={44}
                            height={44}
                            className="w-full h-full object-contain"
                            fallbackLabel={entry.org}
                          />
                        </div>
                      ) : (
                        <span className="w-11 h-11 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 flex items-center justify-center text-[#FF6A00]">
                          <GraduationCap className="w-5 h-5" />
                        </span>
                      )}

                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6A00] tabular-nums">
                        {entry.date}
                      </span>

                      <h4 className="font-display font-bold text-[15.5px] text-white m-0 leading-snug">
                        {entry.title}
                      </h4>

                      <p className="m-0 text-xs font-semibold text-[#E5E7EB]">
                        {entry.org}
                      </p>

                      {entry.tasks?.[0] && (
                        <p className="m-0 text-[12px] text-[#A1A1AA] leading-snug max-w-[240px]">
                          {entry.tasks[0]}
                        </p>
                      )}
                    </div>

                    <span className="font-display font-bold text-[1.65rem] leading-none text-[#FF6A00] tabular-nums">
                      {stepNumber}
                    </span>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2 : EXPÉRIENCES — Cartes compactes en berceaux U orange reliés */}
      <section id="experiences" className="experiences-section py-10 sm:py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-10 lg:px-14">
          <div className="text-center mb-7">
            <h3 className="font-display font-bold text-[clamp(1.65rem,2.8vw,2.2rem)] tracking-[-0.02em] text-white m-0">
              Expériences
            </h3>
            <div aria-hidden="true" className="section-heading-rule">
              <span className="section-heading-diamond" />
            </div>
            <span className="block mt-2 text-xs sm:text-sm font-semibold text-[#A1A1AA]">
              Stages, terrain et engagements ({expEntries.length})
            </span>
          </div>

          <div className="max-w-[980px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {expEntries.map((entry, index) => (
              <div key={entry.id} className="exp-card-shell flex flex-col">
                <div aria-hidden="true" className="exp-cradle" />

                {index < expEntries.length - 1 && (
                  <div aria-hidden="true" className="exp-connector">
                    <span className="exp-connector-dot" />
                  </div>
                )}

                <article className="exp-card-body flex-1 px-4 py-4 flex flex-col items-center text-center gap-2">
                  {entry.logo ? (
                    <div className="w-11 h-11 p-1.5 rounded-xl bg-white border border-black/10 flex items-center justify-center">
                      <ResilientImage
                        src={entry.logo}
                        alt={entry.org}
                        width={44}
                        height={44}
                        className="w-full h-full object-contain"
                        fallbackLabel={entry.org}
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 flex items-center justify-center text-[#FF6A00]">
                      <Briefcase className="w-5 h-5" />
                    </div>
                  )}

                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6A00] tabular-nums">
                    {entry.date}
                  </span>

                  <h4 className="font-display font-bold text-[15.5px] text-white m-0 leading-snug">
                    {entry.title}
                  </h4>

                  <p className="m-0 text-xs font-semibold text-[#E5E7EB]">
                    {entry.org}
                  </p>

                  {entry.tasks?.[0] && (
                    <p className="m-0 text-[12px] text-[#A1A1AA] leading-snug max-w-[240px]">
                      {entry.tasks[0]}
                    </p>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 : CERTIFICATS ET ATTESTATIONS — Cartes horizontales compactes */}
      <section id="certificats" className="certificats-section py-8 sm:py-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-10 lg:px-14">
          {/* En-tête centré sans sticker */}
          <div className="text-center mb-6">
            <h3 className="font-display font-bold text-[clamp(1.45rem,2.4vw,1.95rem)] tracking-[-0.02em] leading-tight text-[#0D0E12] m-0">
              Certificats <span className="text-[#FF6A00]">et attestations</span>
            </h3>
            <div aria-hidden="true" className="section-heading-rule">
              <span className="section-heading-diamond" />
            </div>
            <p className="m-0 mt-1.5 text-xs sm:text-[13px] text-[#4B5563]">
              Vos justificatifs officiels, en un coup d’œil
            </p>
            <div className="mt-2.5 flex justify-center">
              <div className="cert-count-badge">
                <span className="w-6 h-6 rounded-full bg-[#0D0E12] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {CERTIFICATIONS.length}
                </span>
                <span className="text-xs font-bold text-[#0D0E12] whitespace-nowrap">
                  Justificatifs officiels
                </span>
              </div>
            </div>
          </div>

          {/* Liste des cartes horizontales compactes */}
          <div className="max-w-[920px] mx-auto flex flex-col gap-3.5 sm:gap-4">
            {CERTIFICATIONS.map((cert) => {
              const isCert = cert.kind === 'Certificat';
              const KindIcon = isCert ? Trophy : Megaphone;
              const ctaLabel = isCert
                ? 'Consulter le certificat'
                : 'Consulter l’attestation';

              return (
                <article key={cert.id} className="cert-showcase-card">
                  <div aria-hidden="true" className="cert-card-sheen" />

                  {/* Volet gauche sombre avec rubans obliques orange */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Agrandir ${cert.title}`}
                    className="cert-preview-pane"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 260 190"
                      preserveAspectRatio="none"
                      className="cert-preview-ribbon w-full h-full"
                    >
                      <path
                        d="M-15 165 Q 55 85 170 -10 L 210 -10 Q 95 95 35 200 L -15 200 Z"
                        fill="#FF6A00"
                        opacity="0.9"
                      />
                      <path
                        d="M-20 110 Q 40 45 120 -10 L 140 -10 Q 60 55 -5 130 Z"
                        fill="#FF6A00"
                        opacity="0.45"
                      />
                    </svg>
                    <div aria-hidden="true" className="cert-preview-glow" />

                    <div className="cert-preview-doc">
                      {cert.previewImage ? (
                        <ResilientImage
                          src={cert.previewImage}
                          alt={cert.title}
                          className="w-full h-full object-contain rounded-[4px]"
                          fallbackLabel={cert.title}
                        />
                      ) : (
                        <Award className="w-8 h-8 text-[#FF6A00]" aria-hidden="true" />
                      )}
                    </div>
                  </button>

                  {/* Contenu central + bouton d'action à droite */}
                  <div className="relative z-10 flex-1 min-w-0 p-4 lg:px-5 lg:py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
                    <div className="flex-1 min-w-0 flex flex-col items-start gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FF6A00] text-[#0D0E12] text-[10px] font-bold uppercase tracking-wider">
                        <KindIcon className="w-3 h-3" aria-hidden="true" />
                        <span>{cert.kind}</span>
                      </span>

                      <h4 className="font-display font-bold text-[1rem] sm:text-[1.1rem] text-[#0D0E12] m-0 leading-snug">
                        {cert.title}
                      </h4>

                      <p className="m-0 text-[12px] sm:text-[12.5px] text-[#374151] leading-snug max-w-xl">
                        {cert.summary}
                      </p>

                      <div className="pt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-semibold text-[#111216]">
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <span aria-hidden="true" className="cert-meta-icon">
                            <Landmark className="w-3 h-3" />
                          </span>
                          <span className="leading-snug">{cert.issuer}</span>
                        </span>

                        <span
                          aria-hidden="true"
                          className="hidden sm:inline-block w-px h-3.5 bg-black/15"
                        />

                        <span className="inline-flex items-center gap-1.5">
                          <span aria-hidden="true" className="cert-meta-icon">
                            <Calendar className="w-3 h-3" />
                          </span>
                          <span className="uppercase tracking-wide tabular-nums">
                            {cert.date}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="cert-cta-btn w-full sm:w-auto"
                      >
                        <span>{ctaLabel}</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modale de consultation plein écran */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-[#15171E] text-white border border-[#FF6A00]/40 p-3 sm:p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Fermer le document"
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#0D0E12]/90 border border-white/25 text-white hover:bg-[#FF6A00] hover:text-[#0D0E12] hover:border-[#FF6A00] transition-colors cursor-pointer"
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
              <p className="m-0 text-xs sm:text-sm text-[#374151]">
                {selectedCert.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

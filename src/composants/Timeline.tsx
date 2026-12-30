/* Parcours subdivisé en 3 sections distinctes : Formation, Expériences et Certificats */

import { useEffect, useState } from 'react';
import { Award, Briefcase, GraduationCap, X } from 'lucide-react';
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
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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

      {/* SECTION 1 : FORMATION — Cartes sombres à languettes orange haut et bas */}
      <section id="formation" className="formation-section py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-9">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 text-[#FF6A00] flex items-center justify-center shrink-0"
              >
                <GraduationCap className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-[clamp(1.55rem,2.6vw,2.1rem)] text-[#111216] m-0">
                Formation
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#4B5563]">
              Cursus académique ({eduEntries.length} étapes)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {eduEntries.map((entry, index) => {
              const stepNumber = String(index + 1).padStart(2, '0');
              return (
                <div key={entry.id} className="formation-tab-shell flex flex-col">
                  <span aria-hidden="true" className="formation-tab-top" />
                  <span aria-hidden="true" className="formation-tab-bottom" />

                  <article className="formation-tab-card flex-1 px-6 py-7 flex flex-col items-center text-center justify-between gap-5">
                    <div className="flex flex-col items-center gap-3.5">
                      {entry.logo ? (
                        <div className="w-14 h-14 p-2 rounded-2xl bg-white border border-black/10 flex items-center justify-center">
                          <ResilientImage
                            src={entry.logo}
                            alt={entry.org}
                            width={56}
                            height={56}
                            className="w-full h-full object-contain"
                            fallbackLabel={entry.org}
                          />
                        </div>
                      ) : (
                        <span className="w-14 h-14 rounded-2xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 flex items-center justify-center text-[#FF6A00]">
                          <GraduationCap className="w-6 h-6" />
                        </span>
                      )}

                      <span className="text-xs font-bold uppercase tracking-wider text-[#FF6A00] tabular-nums">
                        {entry.date}
                      </span>

                      <h4 className="font-display font-bold text-lg text-white m-0 leading-snug">
                        {entry.title}
                      </h4>

                      <p className="m-0 text-xs sm:text-sm font-semibold text-[#E5E7EB]">
                        {entry.org}
                      </p>

                      {entry.tasks?.[0] && (
                        <p className="m-0 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-xs">
                          {entry.tasks[0]}
                        </p>
                      )}
                    </div>

                    <span className="font-display font-bold text-[2.25rem] leading-none text-[#FF6A00] tabular-nums">
                      {stepNumber}
                    </span>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2 : EXPÉRIENCES — Cartes verticales en berceaux U orange reliés */}
      <section id="experiences" className="experiences-section py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 text-[#FF6A00] flex items-center justify-center shrink-0"
              >
                <Briefcase className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-[clamp(1.55rem,2.6vw,2.1rem)] text-white m-0">
                Expériences
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#A1A1AA]">
              Stages, terrain et engagements ({expEntries.length})
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {expEntries.map((entry, index) => (
              <div key={entry.id} className="exp-card-shell flex flex-col">
                <div aria-hidden="true" className="exp-cradle" />

                {index < expEntries.length - 1 && (
                  <div aria-hidden="true" className="exp-connector">
                    <span className="exp-connector-dot" />
                  </div>
                )}

                <article className="exp-card-body flex-1 px-6 py-7 flex flex-col items-center text-center gap-3.5">
                  {entry.logo ? (
                    <div className="w-14 h-14 p-2 rounded-2xl bg-white border border-black/10 flex items-center justify-center">
                      <ResilientImage
                        src={entry.logo}
                        alt={entry.org}
                        width={56}
                        height={56}
                        className="w-full h-full object-contain"
                        fallbackLabel={entry.org}
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 flex items-center justify-center text-[#FF6A00]">
                      <Briefcase className="w-6 h-6" />
                    </div>
                  )}

                  <span className="text-xs font-bold uppercase tracking-wider text-[#FF6A00] tabular-nums">
                    {entry.date}
                  </span>

                  <h4 className="font-display font-bold text-lg text-white m-0 leading-snug">
                    {entry.title}
                  </h4>

                  <p className="m-0 text-xs sm:text-sm font-semibold text-[#E5E7EB]">
                    {entry.org}
                  </p>

                  {entry.tasks?.[0] && (
                    <p className="m-0 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed max-w-xs">
                      {entry.tasks[0]}
                    </p>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 : CERTIFICATS — Cartes blanches horizontales à crochets orange */}
      <section id="certificats" className="certificats-section py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-9">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 text-[#FF6A00] flex items-center justify-center shrink-0"
              >
                <Award className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-[clamp(1.55rem,2.6vw,2.1rem)] text-[#111216] m-0">
                Certificats et attestations
              </h3>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#4B5563]">
              {CERTIFICATIONS.length} justificatifs officiels
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="cert-bracket-card px-7 py-6 sm:px-8 sm:py-7 flex flex-col sm:flex-row items-center gap-5 sm:gap-6"
              >
                {cert.previewImage ? (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`Agrandir ${cert.title}`}
                    className="group relative w-36 h-28 sm:w-32 sm:h-28 rounded-xl bg-[#111216] border border-black/10 p-1.5 shrink-0 cursor-pointer flex items-center justify-center overflow-hidden"
                  >
                    <ResilientImage
                      src={cert.previewImage}
                      alt={cert.title}
                      className="w-full h-full object-contain rounded-lg transition-transform duration-200 group-hover:scale-105"
                      fallbackLabel={cert.title}
                    />
                  </button>
                ) : (
                  <span className="w-20 h-20 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <Award className="w-9 h-9" />
                  </span>
                )}

                <div className="flex-1 min-w-0 w-full flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                    <span className="text-[#FF6A00]">{cert.kind}</span>
                    <span className="text-[#4B5563] tabular-nums">{cert.date}</span>
                  </div>

                  <h4 className="font-display font-bold text-lg text-[#111216] m-0 leading-snug">
                    {cert.title}
                  </h4>

                  <div aria-hidden="true" className="cert-accent-rule" />

                  <p className="m-0 text-xs sm:text-sm text-[#374151] leading-relaxed">
                    {cert.summary}
                  </p>

                  <div className="pt-1 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#111216] truncate">
                      {cert.issuer}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#111216] text-white text-xs font-bold hover:bg-[#FF6A00] hover:text-[#0D0E12] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Consulter
                    </button>
                  </div>
                </div>
              </article>
            ))}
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

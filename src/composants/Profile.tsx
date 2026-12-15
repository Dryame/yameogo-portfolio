/**
 * ============================================================================
 * SECTION PROFIL
 * Fond de section blanc pur avec en-tête noir, et champs/cartes en noir
 * profond avec typographie blanche très lisible et repères jaunes.
 * ============================================================================
 */

import { Compass, User } from 'lucide-react';
import { PROFILE } from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Modélisation & logique',
    text: PROFILE.aboutParagraphs[0],
  },
  {
    index: '02',
    title: 'Rigueur & fiabilité',
    text: PROFILE.aboutParagraphs[1],
  },
  {
    index: '03',
    title: 'Objectif stage',
    text: PROFILE.aboutParagraphs[2],
  },
];

const SCHOOL_FULL_NAMES: Record<string, string> = {
  epo: 'École Polytechnique de Ouagadougou',
  ulbo: 'Université de Ouahigouya (ex ULBO)',
};

export function Profile() {
  return (
    <section
      id="profil"
      className="profile-section py-12 sm:py-16"
    >
      {/* Courbes décoratives jaunes aux angles de la section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -top-2 -left-2 w-24 h-24 opacity-95"
      >
        <path d="M0 0H76C52 38 28 62 0 84V0Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 opacity-95"
      >
        <path d="M0 120H78C48 90 26 66 0 42V120Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -right-2 w-24 h-24 opacity-95"
      >
        <path d="M120 120H42C72 90 94 66 120 42V120Z" fill="#FFD500" />
      </svg>

      {/* Conteneur pleine largeur pour occuper tout l'écran */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* En-tête de section noir sur fond blanc */}
        <div className="mb-8">
          <div className="flex items-center gap-4 pb-5">
            <span
              aria-hidden="true"
              className="w-11 h-11 rounded-xl bg-[#FFD500] border border-[#111827]/15 text-[#111827] flex items-center justify-center shrink-0"
            >
              <User className="w-6 h-6" />
            </span>
            <span aria-hidden="true" className="w-[2px] h-8 bg-[#111827] dark:bg-[#FFD500]" />
            <h2 className="font-display font-bold text-[clamp(1.9rem,3.6vw,2.6rem)] tracking-[-0.02em] text-[#090B0F] dark:text-white m-0">
              Profil
            </h2>
          </div>

          <div className="relative h-[1px] bg-[#E2E8F0] dark:bg-white/15">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 w-24 h-[3px] bg-[#FFD500]"
            />
          </div>
        </div>

        {/* Disposition bi-colonne pleine largeur */}
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] xl:grid-cols-[440px_1fr] gap-6 items-stretch">
          {/* Colonne gauche : Photo éditoriale */}
          <figure className="profile-card relative m-0 min-h-[360px] aspect-[4/3] lg:aspect-auto lg:h-full">
            <ResilientImage
              src={PROFILE.speakingImage}
              alt={PROFILE.speakingAlt}
              width={900}
              height={1125}
              className="w-full h-full object-cover object-[50%_8%]"
              fallbackLabel={PROFILE.speakingTitle}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#090B0F]/95 via-[#090B0F]/65 to-transparent pointer-events-none"
            />
            <figcaption className="absolute z-10 left-6 right-6 bottom-6 text-white text-sm sm:text-base">
              <span
                aria-hidden="true"
                className="block w-10 h-[3px] rounded-full bg-[#FFD500] mb-2.5"
              />
              <strong className="block font-display font-bold text-white text-lg sm:text-xl">
                {PROFILE.speakingTitle}
              </strong>
              <span className="text-[#F1F5F9]">{PROFILE.speakingSubtitle}</span>
            </figcaption>
          </figure>

          {/* Colonne droite : Champs À propos + Écoles en noir */}
          <div className="flex flex-col justify-between gap-5">
            {/* 1. Carte À propos noire haute lisibilité */}
            <div className="profile-card flex flex-col flex-1 justify-between">
              <div className="profile-card-header px-6 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-xl bg-[#FFD500] text-[#111827] flex items-center justify-center shrink-0"
                  >
                    <Compass className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white m-0">
                      À propos
                    </h3>
                    <span
                      aria-hidden="true"
                      className="block w-10 h-[2px] bg-[#FFD500] mt-1.5"
                    />
                  </div>
                </div>

                <span className="px-3.5 py-1 rounded-full bg-[#FFD500] text-xs font-bold uppercase tracking-wider text-[#111827]">
                  Parcours &amp; démarche
                </span>
              </div>

              <div className="px-6 py-2 divide-y divide-white/12">
                {ABOUT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="py-3.5 grid grid-cols-[38px_1fr] gap-3.5 items-start"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FFD500] text-[#111827] font-display font-bold text-xs tabular-nums mt-0.5">
                      {pillar.index}
                    </span>
                    <div>
                      <h4 className="m-0 font-display font-bold text-[1.02rem] sm:text-[1.08rem] text-white mb-0.5">
                        {pillar.title}
                      </h4>
                      <p className="m-0 text-[0.95rem] text-[#F8FAFC] leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Établissements d'ingénierie en cartes noires */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PROFILE.schools.map((school, idx) => (
                <div
                  key={school.id}
                  className="profile-card flex items-center gap-4 p-4 sm:p-5"
                >
                  <div className="shrink-0 w-14 h-14 p-1.5 bg-white rounded-xl flex items-center justify-center">
                    <ResilientImage
                      src={school.logo}
                      alt={school.alt}
                      className="w-full h-full object-contain"
                      fallbackLabel={school.shortName}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <strong className="px-2 py-0.5 rounded-md bg-[#FFD500] text-[#111827] font-display font-bold text-sm shrink-0">
                          {school.shortName}
                        </strong>
                        <span className="text-xs font-bold text-[#E2E8F0] truncate">
                          {SCHOOL_FULL_NAMES[school.id]}
                        </span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#242936] border border-white/15 text-xs font-bold text-white tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                    </div>
                    <small className="block mt-1.5 text-[0.95rem] font-semibold text-white leading-snug">
                      {school.degree}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

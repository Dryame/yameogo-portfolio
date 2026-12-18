/* Section À propos */

import { PROFILE } from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

const SCHOOL_YEARS: Record<string, string> = {
  epo: 'En cours',
  ulbo: '2021 - 2024',
};

export function Profile() {
  return (
    <section id="profil" className="profile-section py-14 sm:py-18">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-10 lg:gap-14 items-center">
        <div className="relative pb-4 pl-4">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-24 h-24 bg-[#FF6A00]"
            style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
          />
          <figure className="profile-photo-card relative z-10 m-0 aspect-[4/4.3]">
            <ResilientImage
              src={PROFILE.speakingImage}
              alt={PROFILE.speakingAlt}
              width={900}
              height={968}
              className="w-full h-full object-cover object-[50%_10%]"
              fallbackLabel={PROFILE.speakingTitle}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#0D0E12]/95 via-[#0D0E12]/55 to-transparent pointer-events-none"
            />
            <figcaption className="absolute left-5 right-5 bottom-4 flex items-end justify-between gap-3 text-white">
              <div>
                <strong className="block font-display font-bold text-lg leading-snug">
                  {PROFILE.speakingTitle}
                </strong>
                <span className="text-sm text-[#E5E7EB]">
                  {PROFILE.speakingSubtitle}
                </span>
              </div>
              <span className="text-xs font-bold text-[#FF6A00] shrink-0">
                EPO
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col items-start">
          <h2 className="font-display font-bold text-[clamp(1.85rem,3.2vw,2.55rem)] tracking-[-0.02em] text-[#111216] m-0">
            À propos de moi
          </h2>

          <div className="mt-4 space-y-3 text-[#374151] text-[0.98rem] sm:text-base leading-relaxed max-w-2xl">
            <p className="m-0">{PROFILE.aboutParagraphs[0]}</p>
            <p className="m-0">{PROFILE.aboutParagraphs[1]}</p>
            <p className="m-0">{PROFILE.aboutParagraphs[2]}</p>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
            {PROFILE.schools.map((school) => (
              <div
                key={school.id}
                className="profile-pillar-card p-4 flex items-center gap-3.5"
              >
                <div className="shrink-0 w-11 h-11 p-1.5 bg-[#F5F5F7] rounded-lg border border-black/8 flex items-center justify-center">
                  <ResilientImage
                    src={school.logo}
                    alt={school.alt}
                    className="w-full h-full object-contain"
                    fallbackLabel={school.shortName}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <strong className="font-display font-bold text-base text-[#111216]">
                      {school.shortName}
                    </strong>
                    <span className="text-xs font-bold text-[#FF6A00] tabular-nums">
                      {SCHOOL_YEARS[school.id]}
                    </span>
                  </div>
                  <span className="block mt-0.5 text-xs sm:text-sm text-[#4B5563] leading-snug">
                    {school.degree}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#parcours"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#111216] text-white font-bold text-sm sm:text-base no-underline hover:bg-[#FF6A00] hover:text-[#0D0E12] transition-colors whitespace-nowrap shrink-0"
            >
              Voir mon parcours
            </a>

            <a
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-white border border-black/15 text-[#111216] font-bold text-sm sm:text-base no-underline hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors whitespace-nowrap shrink-0"
            >
              Me contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

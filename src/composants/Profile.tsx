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
      <div className="max-w-[1280px] mx-auto px-4 sm:px-10 lg:px-14">
        <div className="text-center mb-9 sm:mb-11">
          <h2 className="font-display font-bold text-[clamp(1.85rem,3.2vw,2.5rem)] tracking-[-0.02em] text-white m-0">
            À propos de moi
          </h2>
          <div aria-hidden="true" className="section-heading-rule">
            <span className="section-heading-diamond" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] xl:grid-cols-[400px_1fr] gap-8 lg:gap-12 xl:gap-14 items-center">
        <div className="flex flex-col items-center">
          <div className="relative pb-4 pl-4 w-full">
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
                fallbackLabel="Sortie d’étude à CIMAF, Bobo-Dioulasso"
              />
            </figure>
          </div>
          <p className="m-0 mt-3 text-sm font-medium text-[#CBD5E1] text-center">
            Sortie d’étude à CIMAF, Bobo-Dioulasso
          </p>
        </div>

        <div className="profile-hud-frame w-full">
          {/* Équerre chanfreinée haut-gauche */}
          <svg
            aria-hidden="true"
            viewBox="0 0 210 105"
            fill="none"
            className="pointer-events-none absolute top-0 left-0 w-[132px] sm:w-[210px] h-[66px] sm:h-[105px] z-10"
          >
            <path
              d="M 2 98 L 2 2 L 195 2"
              stroke="#FFFFFF"
              strokeOpacity="0.38"
              strokeWidth="1.5"
            />
            <polygon points="0,34 11,34 11,88 0,98" fill="#FF6A00" />
            <polygon points="56,0 164,0 154,11 66,11" fill="#FF6A00" />
            <line x1="168" y1="5.5" x2="205" y2="5.5" stroke="#FF6A00" strokeWidth="2" />
          </svg>

          {/* Équerre chanfreinée bas-droite */}
          <svg
            aria-hidden="true"
            viewBox="0 0 210 105"
            fill="none"
            className="pointer-events-none absolute bottom-0 right-0 w-[132px] sm:w-[210px] h-[66px] sm:h-[105px] z-10"
          >
            <path
              d="M 208 7 L 208 103 L 15 103"
              stroke="#FFFFFF"
              strokeOpacity="0.38"
              strokeWidth="1.5"
            />
            <polygon points="210,71 199,71 199,17 210,7" fill="#FF6A00" />
            <polygon points="154,105 46,105 56,94 144,94" fill="#FF6A00" />
            <line x1="42" y1="99.5" x2="5" y2="99.5" stroke="#FF6A00" strokeWidth="2" />
          </svg>

          <span aria-hidden="true" className="profile-hud-corner-tr" />
          <span aria-hidden="true" className="profile-hud-corner-bl" />
          <span aria-hidden="true" className="profile-hud-ticks profile-hud-ticks--top hidden sm:block" />
          <span aria-hidden="true" className="profile-hud-ticks profile-hud-ticks--bottom hidden sm:block" />

          <div className="profile-hud-inner p-5 sm:p-8 flex flex-col items-start">
            <div className="space-y-3 text-[#CBD5E1] text-[0.98rem] sm:text-base leading-relaxed max-w-2xl">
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
                  <div className="shrink-0 w-11 h-11 p-1.5 bg-white rounded-lg border border-white/15 flex items-center justify-center">
                    <ResilientImage
                      src={school.logo}
                      alt={school.alt}
                      className="w-full h-full object-contain"
                      fallbackLabel={school.shortName}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <strong className="font-display font-bold text-base text-white">
                        {school.shortName}
                      </strong>
                      <span className="text-xs font-bold text-[#FF6A00] tabular-nums">
                        {SCHOOL_YEARS[school.id]}
                      </span>
                    </div>
                    <span className="block mt-0.5 text-xs sm:text-sm text-[#CBD5E1] leading-snug">
                      {school.degree}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#parcours"
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#FF6A00] text-[#0D0E12] font-bold text-sm sm:text-base no-underline hover:bg-[#FF8533] transition-colors whitespace-nowrap shrink-0"
              >
                Voir mon parcours
              </a>

              <a
                href="#contact"
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-transparent border border-white/25 text-white font-bold text-sm sm:text-base no-underline hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors whitespace-nowrap shrink-0"
              >
                Me contacter
              </a>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

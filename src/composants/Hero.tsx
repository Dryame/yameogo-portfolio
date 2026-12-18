/* Section Accueil (Hero) */

import { ArrowRight, Github } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS } from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

const HERO_STATS = [
  {
    value: 'Cybersécurité',
    label: 'Orientation souhaitée',
  },
  {
    value: `${PROJECTS.length} projets`,
    label: 'Web, sécurité et réseaux',
  },
  {
    value: `${CERTIFICATIONS.length} certificats`,
    label: 'Python et vie associative',
  },
  {
    value: 'EPO, Ing. 2',
    label: 'Génie informatique',
  },
];

export function Hero() {
  return (
    <section id="accueil" className="hero-section pt-10 sm:pt-14 lg:pt-16">
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none hidden lg:block absolute right-0 top-0 h-full w-[44%] opacity-95"
      >
        <polygon points="240,0 600,0 600,600 70,600" fill="#FF6A00" opacity="0.16" />
        <polygon points="330,70 600,0 600,520 175,600" fill="#FF6A00" opacity="0.92" />
        <line x1="120" y1="600" x2="495" y2="35" stroke="#FF8533" strokeWidth="3" opacity="0.65" />
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 pb-10 sm:pb-14 grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-12 items-center">
        <div className="flex flex-col items-start">
          <p className="m-0 mb-3 text-sm font-bold text-[#FF6A00]">
            Élève ingénieur en génie informatique
          </p>

          <h1 className="font-display font-bold tracking-[-0.02em] leading-[1.04] m-0 text-[clamp(2.6rem,5.4vw,4.35rem)]">
            <span className="block text-white">{PROFILE.firstName}</span>
            <span className="block text-[#FF6A00] mt-1">{PROFILE.lastName}</span>
          </h1>

          <p className="mt-5 mb-7 max-w-xl text-base sm:text-[1.08rem] text-[#CBD5E1] leading-relaxed">
            Étudiant à l’École Polytechnique de Ouagadougou, je m’oriente vers
            la cybersécurité tout en développant des applications web, des APIs
            et des solutions réseau.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#projets"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF6A00] text-[#0D0E12] font-bold text-sm sm:text-base no-underline hover:bg-[#FF8533] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Voir mes projets</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#15171E] border border-white/20 text-white font-bold text-sm sm:text-base no-underline hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="hero-portrait-stage">
            <figure className="hero-portrait-frame m-0 w-[265px] sm:w-[325px] lg:w-[375px] aspect-[4/4.3]">
              <ResilientImage
                src={PROFILE.portraitImage}
                alt={PROFILE.portraitAlt}
                width={800}
                height={860}
                loading="eager"
                className="block w-full h-full object-cover object-[50%_18%]"
                fallbackLabel={`${PROFILE.firstName} ${PROFILE.lastName}`}
              />
            </figure>
          </div>
        </div>
      </div>

      <div className="relative z-10 hero-metrics-strip">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="py-4 sm:py-5 px-3 sm:px-6 first:pl-0">
              <strong className="block font-display font-bold text-base sm:text-lg text-white leading-tight">
                {stat.value}
              </strong>
              <span className="block text-xs sm:text-sm text-[#A1A1AA] mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

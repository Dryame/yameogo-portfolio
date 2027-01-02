/* Section Accueil (Hero) */

import { ArrowRight, Github } from 'lucide-react';
import { PROFILE } from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section id="accueil" className="hero-section pt-10 sm:pt-14 lg:pt-16">
      <img
        src={PROFILE.heroBgImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      <div aria-hidden="true" className="hero-bg-overlay" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-10 lg:px-14 pb-12 sm:pb-16 lg:pb-20 grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-12 items-center">
        <div className="flex flex-col items-start">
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D0E12]/55 backdrop-blur-[4px] border border-white/25 text-white font-bold text-sm sm:text-base no-underline hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="hero-portrait-stage">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="hero-portrait-eclipse"
            >
              <defs>
                <linearGradient id="eclipseRingGrad" x1="15%" y1="80%" x2="88%" y2="12%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                  <stop offset="32%" stopColor="#60a5fa" stopOpacity="0.85" />
                  <stop offset="68%" stopColor="#bae6fd" stopOpacity="1" />
                  <stop offset="86%" stopColor="#e0f2fe" stopOpacity="1" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.75" />
                </linearGradient>
                <filter id="eclipseSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <circle
                cx="200"
                cy="200"
                r="190"
                fill="none"
                stroke="url(#eclipseRingGrad)"
                strokeWidth="3"
                filter="url(#eclipseSoftGlow)"
              />
              <circle
                cx="200"
                cy="200"
                r="190"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="1.2"
                strokeOpacity="0.75"
              />
            </svg>
            <figure className="hero-portrait-frame m-0">
              <div className="hero-portrait-crop">
                <ResilientImage
                  src={PROFILE.portraitImage}
                  alt={PROFILE.portraitAlt}
                  width={800}
                  height={800}
                  loading="eager"
                  className="block w-full h-full object-cover object-[50%_18%]"
                  fallbackLabel={`${PROFILE.firstName} ${PROFILE.lastName}`}
                />
              </div>
            </figure>
          </div>
        </div>
      </div>

    </section>
  );
}

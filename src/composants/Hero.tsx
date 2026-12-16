/**
 * ============================================================================
 * SECTION ACCUEIL (HERO)
 * Composition éditoriale pleine largeur : identité épurée sans paragraphe
 * sous le nom, séparation architecturale jaune, boutons structurés et
 * portrait circulaire encadré par 4 arcs concentriques.
 * ============================================================================
 */

import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, Download, Github, User } from 'lucide-react';
import { PROFILE } from '../donnees/portfolio';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  /* Met la vidéo d'arrière-plan en pause si l'utilisateur préfère les animations réduites */
  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      if (mediaQuery.matches) {
        video.pause();
      }
    };
    syncMotion();
    mediaQuery.addEventListener('change', syncMotion);
    return () => mediaQuery.removeEventListener('change', syncMotion);
  }, []);

  return (
    <section
      id="accueil"
      className="hero-section py-14 sm:py-20 lg:py-24 flex items-center"
    >
      {/* Vidéo animée d'arrière-plan (réseau connecté) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center scale-[1.1] opacity-85 dark:opacity-75"
        >
          <source
            src="/medias/videos/fond-accueil.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-video-overlay absolute inset-0" />
      </div>

      {/* Courbes décoratives jaunes aux angles pour lier l'Accueil aux autres sections */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -top-2 -right-2 w-24 h-24 opacity-95"
      >
        <path d="M120 0H44C68 38 92 62 120 84V0Z" fill="#FFD500" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -left-2 w-24 h-24 opacity-95"
      >
        <path d="M0 120H78C48 90 26 66 0 42V120Z" fill="#FFD500" />
      </svg>

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
        {/* Colonne gauche : Identité grand format sans texte descriptif sous le nom */}
        <div className="flex flex-col items-start">
          {/* Repère géométrique supérieur */}
          <div aria-hidden="true" className="flex items-center gap-3 mb-5">
            <span className="w-12 h-[3px] rounded-full bg-[#FFD500]" />
            <span className="w-2.5 h-2.5 rounded-sm bg-[#FFD500] rotate-45" />
            <span className="w-20 h-[1px] bg-white/25" />
          </div>

          {/* Nom en typographie monumentale */}
          <h1 className="font-display tracking-[-0.02em] leading-[1.01] m-0">
            <span className="block font-normal text-[clamp(2.35rem,4.8vw,3.85rem)] text-[#CBD5E1]">
              {PROFILE.firstName}
            </span>
            <span className="block font-bold text-[clamp(3.35rem,7.5vw,5.5rem)] text-white mt-0.5">
              {PROFILE.lastName}
            </span>
          </h1>

          {/* Ligne de séparation architecturale sous le nom */}
          <div className="relative w-full max-w-[460px] h-[1px] bg-white/18 my-7">
            <span
              aria-hidden="true"
              className="absolute left-0 -top-[1px] w-24 h-[3px] bg-[#FFD500]"
            />
          </div>

          {/* Boutons d'action structurés */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#projets"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FFD500] text-[#111827] font-bold text-base no-underline shadow-[0_10px_28px_rgba(255,213,0,0.24)] transition-all duration-150 hover:bg-white hover:-translate-y-0.5 whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              <span>Voir mes projets</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 border border-white/30 text-white font-bold text-base no-underline transition-all duration-150 hover:bg-white hover:text-[#111827] hover:border-white whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span>Me contacter</span>
            </a>

            {PROFILE.cvUrl && (
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/30 text-white font-bold text-sm sm:text-base no-underline transition-all duration-150 hover:bg-[#FFD500] hover:text-[#111827] hover:border-[#FFD500] whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Télécharger CV</span>
              </a>
            )}

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil GitHub"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0F1420]/75 border border-white/20 text-[#F1F5F9] font-bold text-sm sm:text-base no-underline hover:border-[#FFD500] hover:text-[#FFD500] transition-colors min-h-[48px]"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Colonne droite : Portrait circulaire entouré des 4 traits d'encadrement */}
        <div className="relative flex flex-col items-center lg:items-end">
          <div className="hero-portrait-wrap">
            <span aria-hidden="true" className="hero-portrait-glow" />

            <svg
              aria-hidden="true"
              viewBox="0 0 440 440"
              fill="none"
              className="hero-portrait-arcs"
            >
              {/* Trait 1 : haut-gauche */}
              <path
                d="M 20.8 147.5 A 212 212 0 0 1 147.5 20.8"
                stroke="#FFD500"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Trait 2 : haut-droit */}
              <path
                d="M 292.5 20.8 A 212 212 0 0 1 419.2 147.5"
                stroke="rgba(255, 255, 255, 0.5)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Trait 3 : bas-droit */}
              <path
                d="M 419.2 292.5 A 212 212 0 0 1 292.5 419.2"
                stroke="#FFD500"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Trait 4 : bas-gauche */}
              <path
                d="M 147.5 419.2 A 212 212 0 0 1 20.8 292.5"
                stroke="rgba(255, 255, 255, 0.5)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <figure className="hero-portrait-frame m-0 w-[265px] sm:w-[335px] lg:w-[390px] aspect-square">
              <ResilientImage
                src={PROFILE.portraitImage}
                alt={PROFILE.portraitAlt}
                width={800}
                height={800}
                loading="eager"
                className="block w-full h-full object-cover object-[50%_22%]"
                fallbackLabel={`${PROFILE.firstName} ${PROFILE.lastName}`}
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * ============================================================================
 * COMPOSANT RACINE — Application Portfolio
 * Gère la synchronisation du thème (clair/sombre) et le suivi de la section
 * active lors du défilement pour alimenter la barre de navigation.
 * ============================================================================
 */

import { useEffect, useState } from 'react';
import { Navbar } from './composants/Navbar';
import { Hero } from './composants/Hero';
import { Profile } from './composants/Profile';
import { Projects } from './composants/Projects';
import { Skills } from './composants/Skills';
import { Timeline } from './composants/Timeline';
import { Contact } from './composants/Contact';
import { Footer } from './composants/Footer';

const SECTION_IDS = ['accueil', 'profil', 'projets', 'competences', 'parcours', 'contact'];
const THEME_STORAGE_KEY = 'portfolio-theme-v3';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('profil');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  });

  /* Applique la classe .dark sur <html> et sauvegarde la préférence utilisateur */
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  /* Détecte automatiquement la section visible dans la fenêtre de lecture */
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'accueil' ? 'profil' : entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        <Hero />
        <Profile />
        <Projects />
        <Skills />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

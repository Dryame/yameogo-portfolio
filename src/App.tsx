/* Composant principal du portfolio */

import { useEffect, useState } from 'react';
import { Navbar } from './composants/Navbar';
import { Hero } from './composants/Hero';
import { Profile } from './composants/Profile';
import { Skills } from './composants/Skills';
import { Projects } from './composants/Projects';
import { Timeline } from './composants/Timeline';
import { Contact } from './composants/Contact';
import { Footer } from './composants/Footer';

const SECTION_IDS = ['accueil', 'profil', 'competences', 'projets', 'parcours', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('accueil');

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
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0E12] text-[#F8FAFC]">
      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        {/* 1. Accueil (Sombre) */}
        <Hero />
        {/* 2. Profil (Clair) */}
        <Profile />
        {/* 3. Compétences (Sombre) + Technologies (Clair) */}
        <Skills />
        {/* 4. Projets (Sombre) */}
        <Projects />
        {/* 5. Parcours & Certificats (Clair) */}
        <Timeline />
        {/* 6. Contact (Sombre) */}
        <Contact />
      </main>

      {/* 7. Pied de page (Sombre) */}
      <Footer />
    </div>
  );
}

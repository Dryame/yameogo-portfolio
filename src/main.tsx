/**
 * Point d'entrée principal de l'application React.
 * Monte le composant racine et importe la feuille de style globale.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import { loadPrep } from './lib/prepLoader';
import './styles.css';

const start = () =>
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  );

// React replaces the pre-built page when it starts. On a placements page, fetch that section's code
// first so the page goes straight from the pre-built version to the full one, with no blank moment.
if (/^\/placements(\/|$)/.test(window.location.pathname)) loadPrep().then(start, start);
else start();

// Elsewhere, fetch it as soon as someone points at, touches or tabs to a placements link.
const warm = (e) => {
  if (e.target instanceof Element && e.target.closest('a[href^="/placements"]')) loadPrep().catch(() => {});
};
for (const type of ['pointerover', 'touchstart', 'focusin']) document.addEventListener(type, warm, { passive: true });

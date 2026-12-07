// The start of the app: loads the styles and draws <App /> inside <div id="root">.
// HashRouter: the route sits after the #, so a reload works on GitHub Pages.

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import './style.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);

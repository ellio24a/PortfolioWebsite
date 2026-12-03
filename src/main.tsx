/* ENTRY POINT FOR REACT, ALLOWS THE WEBSITE TO RENDER/RENDERS APP.TSX AND THE WEBSITE STYLING RULES (INDEX.CSS) */

import { StrictMode } from 'react'; /* STRICT MODE RUNS EXTRA CHECKS WHILE I'M DEVELOPING TO WARN ME ABOUT PROBLEMS (IT DOES NOTHING ON THE LIVE SITE) */
import { createRoot } from 'react-dom/client'; /* CONNECTS REACT TO THE REAL WEB PAGE */
import './index.css'; /* GLOBAL STYLES FOR THE WHOLE WEBSITE */
import App from './App.tsx'; /* THE MAIN COMPONENT THAT HOLDS ALL MY PAGES AND ROUTES */

/* FINDS THE <div id="root"> IN INDEX.HTML AND DRAWS MY WHOLE WEBSITE INSIDE IT */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

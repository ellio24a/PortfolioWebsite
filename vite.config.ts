/* SETTINGS FOR VITE, THE TOOL THAT RUNS MY DEVELOPMENT SERVER (npm run dev) AND BUILDS THE FINISHED SITE (npm run build) */

import react from '@vitejs/plugin-react' /* LETS VITE UNDERSTAND REACT AND JSX */
import { defineConfig } from 'vite' /* HELPER THAT GIVES ME AUTOCOMPLETE AND TYPE CHECKING IN THIS SETTINGS FILE */

// VITE SETTINGS DOCUMENTATION: https://vite.dev/config/
export default defineConfig({
  plugins: [react()], /* TURNS ON THE REACT PLUGIN */
  // THE SITE LIVES AT https://ellio24a.github.io/PortfolioWebsite/
  // SO EVERY FILE PATH NEEDS TO START WITH /PortfolioWebsite/
  base: '/PortfolioWebsite/',
})

/* SETTINGS FOR ESLINT, A TOOL THAT CHECKS MY CODE FOR MISTAKES AND BAD HABITS (RUN IT WITH npm run lint) */

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks' /* CHECKS I'M USING REACT HOOKS LIKE useEffect CORRECTLY */
import reactRefresh from 'eslint-plugin-react-refresh' /* KEEPS FILES SET UP SO VITE CAN UPDATE THE PAGE INSTANTLY WHILE I EDIT */
import tseslint from 'typescript-eslint' /* TYPESCRIPT-SPECIFIC CHECKS */
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']), /* DON'T CHECK THE BUILT SITE, ONLY MY SOURCE CODE */
  {
    files: ['**/*.{ts,tsx}'], /* CHECK EVERY TYPESCRIPT AND REACT FILE */
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser, /* LETS ME USE BROWSER THINGS LIKE "document" AND "window" WITHOUT WARNINGS */
    },
  },
])

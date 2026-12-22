import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** GitHub Pages serves this repository from /dw-project-folder-web/. */
const PUBLIC_BASE = '/dw-project-folder-web/'

/** Stands for the site's folder in the prerendered HTML; scripts/prerender.mjs replaces it. */
const PORTABLE_BASE = '/__site__/'

export default defineConfig(({ isSsrBuild }) => {
  // SITE_BASE=./ makes a copy that works from any folder, even opened from the disk.
  const base = process.env.SITE_BASE ?? PUBLIC_BASE
  const isPortable = base === './'
  return {
    plugins: [react()],
    base: isPortable && isSsrBuild ? PORTABLE_BASE : base,
    // Browsers refuse module scripts from the disk, so the portable copy ships a classic one.
    ...(isPortable && !isSsrBuild
      ? {
          build: {
            cssCodeSplit: false,
            modulePreload: false,
            rolldownOptions: { output: { format: 'iife' as const } },
          },
        }
      : {}),
  }
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Adresse publique du site, utilisée pour l'aperçu des liens partagés (LinkedIn, WhatsApp...).
// - Sur Vercel, elle est fournie automatiquement (VERCEL_PROJECT_PRODUCTION_URL).
// - Pour forcer une autre adresse (nom de domaine perso), définir SITE_URL dans Vercel.
const adresseSite = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')

// Remplace %ADRESSE_SITE% dans index.html par l'adresse du site
function adresseDuSite() {
  return {
    name: 'adresse-du-site',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('%ADRESSE_SITE%', adresseSite.replace(/\/$/, '')),
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), adresseDuSite()],
})

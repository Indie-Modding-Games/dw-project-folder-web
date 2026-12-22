import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import './styles/tokens.css'
import './styles/global.css'
import App from './app/App.tsx'
import { langFromPath, loadCatalog } from './i18n/types'
import { createPrefsStore } from './state/prefs'

const lang = langFromPath(window.location.pathname)
const store = createPrefsStore(lang)
const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App store={store} />
  </StrictMode>
)

void loadCatalog(lang).then(() => {
  // The build ships prerendered HTML per language; in development the root is empty.
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
  void store.persist.rehydrate()
})

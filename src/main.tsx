import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './styles/tokens.css'
import './styles/global.css'
import App from './app/App.tsx'
import { langFromPath } from './i18n/types'
import { createPrefsStore } from './state/prefs'

const store = createPrefsStore(langFromPath(window.location.pathname))
const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App store={store} />
  </StrictMode>
)

// El build entrega HTML prerenderizado por idioma; en dev el root llega vacío.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

void store.persist.rehydrate()

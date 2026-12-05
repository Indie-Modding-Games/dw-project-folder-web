import { PrefsContext, type PrefsStore } from '../state/prefs'
import { CatalogView } from '../views/CatalogView'
import { HomeView } from '../views/HomeView'
import { DocumentSync } from './DocumentSync'

/** Raíz de composición: store de preferencias + selección de vista (dev: /dev/catalog). */
export default function App({ store }: { store: PrefsStore }) {
  const showCatalog = import.meta.env.DEV && window.location.pathname.includes('/dev/catalog')
  return (
    <PrefsContext.Provider value={store}>
      <DocumentSync />
      {showCatalog ? <CatalogView /> : <HomeView />}
    </PrefsContext.Provider>
  )
}

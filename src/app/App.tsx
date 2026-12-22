import { PrefsContext, type PrefsStore } from '../state/prefs'
import { CatalogView } from '../views/CatalogView'
import { HomeView } from '../views/HomeView'
import { DocumentSync } from './DocumentSync'

/** Composition root: preferences store and the view (/dev/catalog only in development). */
export default function App({ store }: { store: PrefsStore }) {
  const showCatalog = import.meta.env.DEV && window.location.pathname.includes('/dev/catalog')
  return (
    <PrefsContext.Provider value={store}>
      <DocumentSync />
      {showCatalog ? <CatalogView /> : <HomeView />}
    </PrefsContext.Provider>
  )
}

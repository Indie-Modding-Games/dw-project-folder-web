import { useMemo } from 'react'
import { links } from '../content/links'
import { releases, type PlatformRelease } from '../content/downloads'
import { DownloadPlatformCard } from '../components/DownloadPlatformCard'
import { useLatestRelease, type ResolvedFormat } from '../hooks/useLatestRelease'
import { useI18n } from '../i18n/context'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { SectionTitle } from '../ui/SectionTitle'

interface CardData {
  release: PlatformRelease
  versionLabel: string
  options: ResolvedFormat[]
}

/**
 * Windows, macOS y Linux se renderizan desde el mismo dato: ningún `if` de SO aquí.
 * El enlace real, el nombre, el tamaño y el SHA-256 salen del último release (snapshot del
 * build refrescado con la API). Una plataforma puede ofrecer varias opciones.
 */
export function DownloadsSection() {
  const { t } = useI18n()
  const { resolved, byPlatform, releaseUrl } = useLatestRelease()

  const data = useMemo<CardData[]>(
    () =>
      releases.map((def) => {
        const res = byPlatform[def.id]
        if (!resolved || !res) {
          // Sin datos del release: enlace de reserva a la página de releases.
          return { release: def, versionLabel: t('ui.latestRelease'), options: [] }
        }
        const status = res.formats.length > 0 ? 'available' : 'coming-soon'
        return { release: { ...def, status }, versionLabel: res.versionLabel, options: res.formats }
      }),
    [byPlatform, resolved, t],
  )

  // Enlace directo a la prerelease más reciente (o a la lista de releases si falla).
  const prereleaseUrl = releaseUrl ?? links.releases

  return (
    <section className="section" id="downloads">
      <div className="container">
        <SectionTitle
          id="downloads"
          eyebrow={t('downloads.eyebrow')}
          title={t('downloads.title')}
          subtitle={t('downloads.subtitle')}
        />
        <div className="grid grid-3 downloads-grid">
          {data.map(({ release, versionLabel, options }) => (
            <DownloadPlatformCard key={release.id} release={release} versionLabel={versionLabel} options={options} />
          ))}
        </div>
        <div className="downloads-prereleases">
          <p>
            <Icon name="bug" size={16} />
            <span>{t('downloads.prereleasesHint')}</span>
          </p>
          <Button href={prereleaseUrl} external variant="ghost" icon="github">
            {t('downloads.viewPrereleases')}
          </Button>
        </div>
        <p className="section-note">
          <Icon name="book" size={16} />
          <span>{t('downloads.note')}</span>
        </p>
      </div>
    </section>
  )
}

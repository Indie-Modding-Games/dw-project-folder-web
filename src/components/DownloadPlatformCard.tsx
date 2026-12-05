import type { PlatformRelease } from '../content/downloads'
import type { ResolvedFormat } from '../hooks/useLatestRelease'
import { useI18n } from '../i18n/context'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Icon } from '../ui/Icon'
import { KeyValue } from '../ui/KeyValue'

export interface DownloadPlatformCardProps {
  release: PlatformRelease
  /** Tag del release, o «último release» mientras no hay datos. */
  versionLabel: string
  /** Opciones resueltas del release; vacío → botón único de reserva o deshabilitado. */
  options: ResolvedFormat[]
}

/**
 * Tarjeta de descarga por plataforma. Linux, macOS y Windows usan ESTE mismo componente:
 * el estado y las opciones (AppImage, .deb, .dmg, .pkg…) llegan como props, no hay
 * ningún `if` con el nombre del SO (LSP). Una plataforma puede ofrecer varias descargas.
 */
export function DownloadPlatformCard({ release, versionLabel, options }: DownloadPlatformCardProps) {
  const { t, tArr } = useI18n()
  const available = release.status === 'available'
  const primary = options[0]
  const title = primary ? primary.fileName : release.fileName

  // Pie de la tarjeta: una fila de botones (una por formato) o el enlace de reserva.
  let footer
  if (available && options.length > 0) {
    footer = (
      <>
        {options.map((opt, i) => (
          <Button key={opt.url} href={opt.url} external icon="download" variant={i === 0 ? 'primary' : 'ghost'}>
            {opt.label} · {opt.sizeLabel}
          </Button>
        ))}
      </>
    )
  } else if (available) {
    // Cargando o sin API: enlazamos a la página de releases como reserva.
    footer = (
      <Button href={release.url} external icon="download">
        {t('downloads.download')}
      </Button>
    )
  } else {
    footer = (
      <Button disabled icon="download">
        {t('downloads.download')}
      </Button>
    )
  }

  return (
    <Card
      className="download-card"
      eyebrow={
        <span className="os-row">
          <Icon name={release.icon} size={20} />
          <span className="os-name">{release.osKey}</span>
          <Badge tone={available ? 'success' : 'warn'}>
            {t(available ? 'downloads.available' : 'downloads.soon')}
          </Badge>
        </span>
      }
      title={title}
      footer={footer}
    >
      <div className="kv-list">
        <KeyValue label={t('downloads.version')} value={versionLabel} />
        {options.length > 0 ? (
          <KeyValue label={t('downloads.formats')} value={options.map((o) => o.label).join(' · ')} />
        ) : null}
        {primary?.sha256 ? (
          <KeyValue
            label={t('downloads.sha')}
            value={`${primary.sha256.slice(0, 12)}…`}
            copyText={primary.sha256}
            copyLabel={t('downloads.sha')}
            copiedLabel={t('downloads.copied')}
          />
        ) : null}
      </div>
      <p className="card-text">{t(release.howtoKey)}</p>
      <p className="reqs-label">{t('downloads.requirements')}</p>
      <ul className="reqs-list">
        {tArr(release.reqsKey).map((req) => (
          <li key={req}>{req}</li>
        ))}
      </ul>
    </Card>
  )
}

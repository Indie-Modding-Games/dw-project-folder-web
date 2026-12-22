import { donations, repositories } from '../content/community'
import { docsUrl, links } from '../content/links'
import { project } from '../content/project'
import { useI18n } from '../i18n/context'
import { Button } from '../ui/Button'
import { ExternalLink } from '../ui/ExternalLink'
import { Icon } from '../ui/Icon'
import { SectionTitle } from '../ui/SectionTitle'

/** Discord first, then bug reports, docs and code; donations close the page quietly. */
export function CommunitySection() {
  const { t, tArr, lang } = useI18n()
  return (
    <section className="section" id="community">
      <div className="container">
        <SectionTitle title={t('community.title')} subtitle={t('community.subtitle')} />
        <div className="community">
          <article className="community-discord">
            <Icon name="discord" size={56} />
            <h3>{t('community.discordTitle')}</h3>
            <p>{t('community.discordBody')}</p>
            <Button href={links.discord} external>
              {t('community.discordCta')}
            </Button>
          </article>
          <article className="community-bugs">
            <kbd aria-hidden="true">F12</kbd>
            <h3>{t('community.bugsTitle')}</h3>
            <p>{t('community.bugsBody')}</p>
            <ExternalLink href={links.issues}>{t('community.bugsCta')}</ExternalLink>
          </article>
          <article className="community-docs">
            <Icon name="book" size={32} />
            <h3>{t('community.docsTitle')}</h3>
            <p>{t('community.docsBody')}</p>
            <ExternalLink href={docsUrl(lang)}>{t('community.docsCta')}</ExternalLink>
          </article>
          <article className="community-code">
            <h3>{t('community.codeTitle')}</h3>
            <p>{t('community.codeBody')}</p>
            <ul className="repo-list">
              {repositories.map(({ name, bodyKey, href }) => (
                <li key={name}>
                  <ExternalLink href={href}>{name}</ExternalLink>
                  <span>{t(bodyKey)}</span>
                </li>
              ))}
            </ul>
            <p className="techs">
              {t('community.techsLabel')} {project.techs.join(' · ')}
            </p>
          </article>
        </div>
        <div className="support">
          <div>
            <h3>{t('community.supportTitle')}</h3>
            <p>{t('community.supportBody')}</p>
            <ul className="support-options">
              {donations.map(({ icon, bodyKey, ctaKey, href }) => (
                <li key={ctaKey}>
                  <Button href={href} external variant="ghost" icon={icon}>
                    {t(ctaKey)}
                  </Button>
                  <span>{t(bodyKey)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t('community.otherTitle')}</h3>
            <ul className="support-other">
              {tArr('community.other').map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

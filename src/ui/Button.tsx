import type { ReactNode } from 'react'
import type { IconName } from './icons'
import { Icon } from './Icon'
import { NewTabMark } from './NewTabMark'

export interface ButtonProps {
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'sm'
  icon?: IconName
  /** With an href it renders <a>, without it <button>. */
  href?: string
  /** Opens in a new tab and says so. */
  external?: boolean
  onClick?: () => void
  disabled?: boolean
  id?: string
  children: ReactNode
  className?: string
}

/** The only action atom of the site. Primary (gold) is kept for the main action of each block. */
export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  href,
  external,
  onClick,
  disabled,
  id,
  children,
  className = '',
}: ButtonProps) {
  const classes = `btn btn-${variant}${size === 'sm' ? ' btn-sm' : ''} ${className}`.trim()
  const inner = (
    <>
      {icon ? <Icon name={icon} size={size === 'sm' ? 15 : 18} /> : null}
      <span>{children}</span>
      {external ? <NewTabMark /> : null}
    </>
  )

  if (href) {
    return (
      <a
        id={id}
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onClick={onClick}
      >
        {inner}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  )
}

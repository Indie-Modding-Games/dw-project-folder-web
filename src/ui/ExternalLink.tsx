import type { ReactNode } from 'react'
import { NewTabMark } from './NewTabMark'

export interface ExternalLinkProps {
  href: string
  children: ReactNode
  className?: string
}

export function ExternalLink({ href, children, className = '' }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`ext-link ${className}`.trim()}>
      {children}
      <NewTabMark />
    </a>
  )
}

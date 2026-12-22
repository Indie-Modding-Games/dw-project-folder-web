import type { ReactNode } from 'react'

export interface SectionTitleProps {
  title: string
  subtitle?: string
  children?: ReactNode
}

export function SectionTitle({ title, subtitle, children }: SectionTitleProps) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
      {children}
    </div>
  )
}

import type { SVGProps } from 'react'
import { ICONS, type IconName } from './icons'

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  size?: number
}

export function Icon({ name, size = 18, ...rest }: IconProps) {
  const glyph = ICONS[name]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path
        d={glyph.d}
        fill={glyph.stroke ? 'none' : 'currentColor'}
        stroke={glyph.stroke ? 'currentColor' : 'none'}
        strokeWidth={glyph.stroke ? 1.8 : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

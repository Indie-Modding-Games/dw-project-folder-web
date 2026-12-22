import night from '../assets/hero/night.webp'
import nightWide from '../assets/hero/night-wide.webp'
import sunset from '../assets/hero/sunset.webp'
import sunsetWide from '../assets/hero/sunset-wide.webp'

/** The island of the hero at the end of the day: night in the dark theme, dusk in the light one. */
export function ClosingScene() {
  return (
    <div className="closing-scene" data-bleed aria-hidden="true">
      <SceneImage className="scene-night" phone={night} wide={nightWide} />
      <SceneImage className="scene-dusk" phone={sunset} wide={sunsetWide} />
      <div className="scene-stars" />
    </div>
  )
}

/** The one the theme hides is lazy and never downloads. */
function SceneImage({ className, phone, wide }: { className: string; phone: string; wide: string }) {
  return (
    <picture className={className}>
      <source media="(min-width: 560px)" srcSet={wide} width={1780} height={540} />
      <img src={phone} alt="" width={860} height={540} loading="lazy" decoding="async" />
    </picture>
  )
}

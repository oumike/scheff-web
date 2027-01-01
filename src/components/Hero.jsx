import { useEffect, useState } from 'react'
import { CAN_FLASH } from '../platform.js'

export default function Hero({ product }) {
  const { screen } = product
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <h1>{product.name}</h1>
          <p className="lede">{product.lede}</p>
          <div className="hero-actions">
            {CAN_FLASH && <a className="btn" href="#flash">Flash from your browser</a>}
            {product.repo && (
              <a className={CAN_FLASH ? 'btn btn-ghost' : 'btn'} href={`https://github.com/oumike/${product.repo}`}
                 target="_blank" rel="noreferrer">View source on GitHub</a>
            )}
          </div>
        </div>

        <HeroScreens key={product.id} screen={product.screen} photo={product.photo} />
      </div>
    </section>
  )
}

const ROTATE_MS = 10000

// The walkie's OLED, taking turns with another device's screen. Both stay in
// one grid cell, so the page doesn't move when they swap.
function HeroScreens({ screen, photo }) {
  const [shown, setShown] = useState(0)

  // Restarts on each change, so a screen picked by hand gets its full time.
  useEffect(() => {
    if (!photo) return undefined
    const timer = setTimeout(() => setShown((n) => 1 - n), ROTATE_MS)
    return () => clearTimeout(timer)
  }, [photo, shown])

  const figure = (i) => ({ className: 'hero-screen', 'data-shown': shown === i, 'aria-hidden': shown !== i })
  return (
    <div className="hero-screens">
      <figure {...figure(0)}>
        <div className="oled">
          <span className="oled-row"><span>{screen.left}</span><span>{screen.right}</span></span>
          {screen.top && <span>{screen.top}</span>}
          <span className="oled-big">{screen.big}</span>
          {screen.under && <span className="oled-under">{screen.under}</span>}
          <span>{screen.bottom}</span>
        </div>
        <figcaption>{screen.caption}</figcaption>
      </figure>
      {photo && (
        <figure {...figure(1)}>
          <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt}
               className={photo.height > photo.width ? 'portrait' : undefined} />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      )}
      {photo && (
        <div className="hero-dots">
          {[screen, photo].map((s, i) => (
            <button key={s.caption} type="button" aria-label={`Show screen ${i + 1} of 2`}
                    aria-pressed={shown === i} onClick={() => setShown(i)} />
          ))}
        </div>
      )}
    </div>
  )
}

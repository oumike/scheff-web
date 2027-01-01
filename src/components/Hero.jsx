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

        <figure className="hero-screen">
          <div className="oled">
            <span className="oled-row"><span>{screen.left}</span><span>{screen.right}</span></span>
            {screen.top && <span>{screen.top}</span>}
            <span className="oled-big">{screen.big}</span>
            {screen.under && <span className="oled-under">{screen.under}</span>}
            <span>{screen.bottom}</span>
          </div>
          <figcaption>{screen.caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}

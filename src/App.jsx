import { useEffect, useState } from 'react'
import { PRODUCTS } from './products.jsx'
import { CAN_FLASH } from './platform.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Devices from './components/Devices.jsx'
import Flasher from './components/Flasher.jsx'
import Docs from './components/Docs.jsx'
import Footer from './components/Footer.jsx'

const MODE_KEY = 'scheff-mode'

// Every path answers with index.html, so the page is picked from the URL.
function currentProduct() {
  const first = window.location.pathname.split('/')[1]
  return PRODUCTS.find(p => p.path.split('/')[1] === first) ?? PRODUCTS[0]
}

function savedMode() {
  try { return localStorage.getItem(MODE_KEY) === 'light' ? 'light' : 'dark' } catch { return 'dark' }
}

export default function App() {
  const [product] = useState(currentProduct)
  const [mode, setMode] = useState(savedMode)

  useEffect(() => { document.title = product.name }, [product])
  useEffect(() => {
    document.documentElement.dataset.mode = mode
    try { localStorage.setItem(MODE_KEY, mode) } catch {}
  }, [mode])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav product={product} mode={mode} onModeChange={setMode} />
      <main id="main">
        <Hero product={product} />
        <Features features={product.features} />
        <Devices
          devices={product.devices}
          title="Supported boards"
          intro={product.devicesIntro ?? (CAN_FLASH
            ? 'Pick your board in the flasher and it writes the matching build.'
            : 'Open this page on a desktop browser to flash one.')}
        />
        {CAN_FLASH && <Flasher product={product} />}
        <Docs steps={product.steps} note={product.note} />
      </main>
      <Footer product={product} />
    </>
  )
}

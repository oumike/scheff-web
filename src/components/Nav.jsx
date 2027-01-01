import { useEffect } from 'react'
import { PRODUCTS } from '../products.jsx'
import ModeToggle from './ModeToggle.jsx'
import { CAN_FLASH } from '../platform.js'

// Single-key shortcuts, as on camillia.sumat.org: `key` is both the shortcut
// and the bracketed letter in the link.
const LINKS = [
  { key: 'd', label: 'evices', href: '#devices' },
  { key: 'f', label: 'lash', href: '#flash' },
  { key: 's', label: 'etup', href: '#setup' },
].filter(l => CAN_FLASH || l.href !== '#flash') // no flasher on iOS (platform.js)

function isTypingTarget(el) {
  if (!el) return false
  if (el.isContentEditable) return true
  return ['INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName)
}

export default function Nav({ product, mode, onModeChange }) {
  // On a phone the tabs scroll sideways: start with the current one in view.
  useEffect(() => {
    document.querySelector('.brand[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [])

  useEffect(() => {
    const onKeyDown = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (isTypingTarget(e.target)) return
      if (document.querySelector('[role="dialog"]')) return
      const hit = LINKS.find(l => l.key === e.key.toLowerCase())
      if (!hit) return
      const target = document.querySelector(hit.href)
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="nav">
      <div className="nav-top">
        <div className="nav-inner nav-top-inner">
          <img className="brand-mark" src="/favicon.svg" alt="" width="28" height="28" />
          <nav className="brands" aria-label="Products">
            {PRODUCTS.map(p => (
              <a
                key={p.id}
                href={p === product ? '#top' : p.path}
                className="brand"
                aria-current={p === product ? 'page' : undefined}
              >
                <span className="brand-lead">{p.lead}</span>{p.tab}
              </a>
            ))}
          </nav>
          <ModeToggle mode={mode} onChange={onModeChange} size="sm" />
        </div>
      </div>

      <nav className="nav-sub" aria-label="Sections">
        <div className="nav-inner nav-sub-inner">
          <ul role="list">
            {LINKS.map(l => (
              <li key={l.key}>
                <a href={l.href}>
                  (<b>{l.key.toUpperCase()}</b>){l.label}
                </a>
              </li>
            ))}
          </ul>
          {product.repo && (
            <ul role="list" className="nav-external">
              <li>
                <a href={`https://github.com/oumike/${product.repo}/releases`} target="_blank" rel="noreferrer">Releases</a>
              </li>
            </ul>
          )}
        </div>
      </nav>
    </header>
  )
}

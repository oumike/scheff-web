import { useEffect, useRef, useState } from 'react'
import 'esp-web-tools'
import { firmwareUrl, manifestUrl, releaseCatalog, releasesForEnv } from '../firmware.js'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
const SUPPORTED = 'serial' in navigator

export default function Flasher({ product }) {
  const { devices, repo } = product
  const [env, setEnv] = useState(devices[0].env)
  const [catalog, setCatalog] = useState(repo ? null : [])
  const [unreachable, setUnreachable] = useState(false)
  const [tag, setTag] = useState(null)
  const [manifest, setManifest] = useState(null) // { key, url } or { key, error }
  const [showNotes, setShowNotes] = useState(false)
  const notesPanelRef = useRef(null)
  const notesCloseRef = useRef(null)
  const notesReturnRef = useRef(null)

  useEffect(() => {
    if (!repo) return
    releaseCatalog(repo).then(setCatalog).catch(() => { setCatalog([]); setUnreachable(true) })
  }, [repo])

  const device = devices.find(d => d.env === env)
  const linux = Boolean(device.linux)
  const releases = catalog ? releasesForEnv(product, catalog, env) : []
  const release = releases.find(r => r.tag === tag) ?? releases[0]
  const key = release && `${env} ${release.tag}`

  useEffect(() => {
    if (!key || linux || !SUPPORTED) return undefined
    let stale = false
    manifestUrl(product, device, release)
      .then(url => { if (!stale) setManifest({ key, url }) })
      .catch(error => { if (!stale) setManifest({ key, error }) })
    return () => { stale = true }
  }, [key])

  const ready = manifest?.key === key ? manifest : null

  function openNotes() {
    notesReturnRef.current = document.activeElement
    setShowNotes(true)
  }

  function closeNotes() {
    setShowNotes(false)
  }

  useEffect(() => {
    if (!showNotes) return undefined

    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    notesCloseRef.current?.focus()

    const onKeyDown = e => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeNotes()
        return
      }
      if (e.key !== 'Tab') return
      const items = notesPanelRef.current?.querySelectorAll(FOCUSABLE)
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      notesReturnRef.current?.focus?.()
    }
  }, [showNotes])

  return (
    <section id="flash">
      <div className="container">
        <h2>Flash from your browser</h2>
        <p className="measure">
          Plug the device in over USB, pick it and a version, and this page writes
          it straight to the device. Reinstalling keeps your settings unless you
          choose to erase the device.
        </p>
        {!SUPPORTED && !linux && (
          <div className="panel notice">
            <strong>This browser can’t flash devices.</strong>{' '}
            Use Chrome, Edge or Opera on a desktop computer, over https.
          </div>
        )}
        <div className="panel flasher">
          <div className="flasher-main">
            <div className="flasher-selects">
              <label className="flasher-select">
                <span>Device</span>
                <select value={env} onChange={e => setEnv(e.target.value)}>
                  {devices.map(d => <option key={d.env} value={d.env}>{d.name}</option>)}
                </select>
              </label>
              <label className="flasher-select">
                <span>Version</span>
                <div className="flasher-version-row">
                  <select value={release?.tag ?? ''} onChange={e => setTag(e.target.value)} disabled={!release}>
                    {releases.map(r => <option key={r.tag} value={r.tag}>{r.tag}</option>)}
                  </select>
                  <button type="button" className="flasher-row-btn" onClick={openNotes} disabled={!release}>
                    Release notes
                  </button>
                  {!linux && release && (
                    <a className="flasher-row-btn" href={firmwareUrl(product, env, release.tag)} download>
                      Download .bin
                    </a>
                  )}
                </div>
              </label>
            </div>
            <div className="flasher-actions">
              {!release ? (
                <button className="btn" disabled>{catalog ? 'No release yet' : 'Loading releases…'}</button>
              ) : linux ? (
                <a className="btn" href={firmwareUrl(product, env, release.tag)} download>
                  Download {release.tag} .deb
                </a>
              ) : ready?.url ? (
                <esp-web-install-button key={key} manifest={ready.url}>
                  <button slot="activate" className="btn">Flash {release.tag}</button>
                </esp-web-install-button>
              ) : (
                <button className="btn" disabled>
                  {!SUPPORTED || ready?.error ? `Flash ${release.tag}` : 'Checking the firmware…'}
                </button>
              )}
            </div>
            {ready?.error && (
              <p className="browser-note">Couldn’t read the firmware file. Reload the page to try again.</p>
            )}
            {device.note && <p className="browser-note">{device.note}</p>}
            {linux && (
              <p className="browser-note">
                {device.store && <>Install it from the {device.store.name} with share
                  code <span className="kbd">{device.store.shareCode}</span>.{' '}</>}
                {release && <>
                  {device.store ? 'Or copy' : 'Copy'} the .deb to the device and run{' '}
                  <span className="kbd">sudo apt install ./{product.assetName(env, release.tag)}</span>.
                </>}
              </p>
            )}
            {unreachable ? (
              <p className="browser-note">
                Couldn’t reach GitHub for the list of releases. Try again later, or see the{' '}
                <a href={`https://github.com/oumike/${repo}/releases`} target="_blank" rel="noreferrer">releases page</a>.
              </p>
            ) : catalog && !release && (
              <p className="browser-note">{product.name} hasn’t been released for this board yet.</p>
            )}
          </div>
          <div className="flasher-device-image" aria-hidden="true">
            <img key={env} src={device.image} alt="" loading="lazy" />
          </div>
        </div>
        {showNotes && release && (
          <div
            className="flasher-notes-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Release notes ${release.tag}`}
            onClick={closeNotes}
          >
            <div
              className="flasher-notes-modal-panel"
              ref={notesPanelRef}
              onClick={e => e.stopPropagation()}
            >
              <div className="flasher-notes-modal-head">
                <strong>{release.tag}</strong>
                <div className="flasher-notes-modal-actions">
                  {release.url && (
                    <a href={release.url} target="_blank" rel="noreferrer">Open on GitHub</a>
                  )}
                  <button
                    type="button"
                    ref={notesCloseRef}
                    className="flasher-notes-modal-close"
                    onClick={closeNotes}
                  >
                    Close
                  </button>
                </div>
              </div>
              {release.notes.trim() ? (
                <pre className="flasher-notes-modal-body">{release.notes.trim()}</pre>
              ) : (
                <p className="browser-note">
                  No embedded release-note body for this tag. Use Open on GitHub.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

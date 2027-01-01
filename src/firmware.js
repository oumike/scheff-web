// Releases and manifests for the in-browser flasher.

export function firmwareUrl(product, env, tag) {
  return `/firmware/${product.repo}/${tag}/${product.assetName(env, tag)}`
}

function partUrl(product, env, tag, start, end) {
  return `/firmware-part/${start}-${end - 1}/${product.repo}/${tag}/${product.assetName(env, tag)}`
}

// Stable releases, newest first: [{ tag, sizes: { assetName: bytes }, notes, url }].
export async function releaseCatalog(repo) {
  const res = await fetch(`https://api.github.com/repos/oumike/${repo}/releases?per_page=100`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`GitHub API ${res.status}`)
  return (await res.json())
    .filter(rel => !rel.draft && !rel.prerelease)
    .map(rel => ({
      tag: rel.tag_name,
      sizes: Object.fromEntries(rel.assets.map(a => [a.name, a.size])),
      notes: rel.body ?? '',
      url: rel.html_url,
    }))
}

export function releasesForEnv(product, catalog, env) {
  return catalog.filter(rel => product.assetName(env, rel.tag) in rel.sizes)
}

const TABLE_END = 0x10000
const DATA = 1
const OTADATA = 0 // the data partition that picks which app slot boots

// A release image is the whole flash from 0x0, blank where the settings live,
// so writing it in one piece would wipe them. This returns the [start, end)
// ranges that leave every data partition alone, as each project's
// scripts/build-site.py does. otadata is still written (blank), so the board
// boots the new app even if an update over the air had moved it to the other
// slot. The dialog's "Erase device" still wipes everything.
export function webParts(head, size) {
  const view = new DataView(head.buffer, head.byteOffset, head.byteLength)
  const isEntry = at => at + 32 <= head.length && head[at] === 0xaa && head[at + 1] === 0x50
  let table = 0x1000
  while (table < TABLE_END && !isEntry(table)) table += 0x1000
  if (table >= TABLE_END) throw new Error('no partition table in the image')

  const skip = []
  for (let at = table; at < table + 0xc00 && isEntry(at); at += 32) {
    const start = view.getUint32(at + 4, true)
    if (head[at + 2] === DATA && head[at + 3] !== OTADATA && start < size) {
      skip.push([start, start + view.getUint32(at + 8, true)])
    }
  }
  skip.sort((a, b) => a[0] - b[0])

  const parts = []
  let at = 0
  for (const [start, end] of [...skip, [size, size]]) {
    if (start > at) parts.push([at, start])
    at = Math.max(at, end)
  }
  return parts
}

// An esp-web-tools manifest as a data: URL. Part URLs must be absolute there.
export async function manifestUrl(product, device, release) {
  const { env } = device
  const size = release.sizes[product.assetName(env, release.tag)]
  const res = await fetch(partUrl(product, env, release.tag, 0, TABLE_END))
  if (!res.ok) throw new Error(`firmware: HTTP ${res.status}`)
  const head = new Uint8Array(await res.arrayBuffer())
  // More than was asked for means the range was ignored, and every part would
  // be the whole image.
  if (head.length !== TABLE_END) throw new Error('firmware: the byte range was ignored')
  const manifest = {
    name: `${product.name} (${device.name})`,
    version: release.tag,
    new_install_prompt_erase: true,
    builds: [{
      chipFamily: device.chip,
      parts: webParts(head, size).map(([start, end]) => ({
        path: window.location.origin + partUrl(product, env, release.tag, start, end),
        offset: start,
      })),
    }],
  }
  return `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(manifest))}`
}

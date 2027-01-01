import test from 'node:test'
import assert from 'node:assert/strict'
import { webParts } from '../src/firmware.js'

function image(entries, tableAt = 0x8000) {
  const head = new Uint8Array(0x10000).fill(0xff)
  const view = new DataView(head.buffer)
  entries.forEach(([type, subtype, start, size], i) => {
    const at = tableAt + i * 32
    head.set([0xaa, 0x50, type, subtype], at)
    view.setUint32(at + 4, start, true)
    view.setUint32(at + 8, size, true)
  })
  return head
}

test('settings are skipped and otadata is written', () => {
  const head = image([
    [1, 2, 0x9000, 0x6000],       // nvs
    [1, 0, 0xf000, 0x2000],       // otadata
    [0, 0x10, 0x20000, 0x5f0000], // ota_0
    [1, 0x81, 0x610000, 0x400000], // storage, past the end of the image
  ])
  assert.deepEqual(webParts(head, 0x1b0000), [[0, 0x9000], [0xf000, 0x1b0000]])
})

test('a data partition inside the image is skipped', () => {
  const head = image([[1, 2, 0x9000, 0x6000], [1, 0x81, 0x100000, 0x10000], [0, 0, 0x110000, 0x100000]])
  assert.deepEqual(webParts(head, 0x180000), [[0, 0x9000], [0xf000, 0x100000], [0x110000, 0x180000]])
})

test('an image without a partition table is refused', () => {
  assert.throws(() => webParts(new Uint8Array(0x10000).fill(0xff), 0x100000), /partition table/)
})

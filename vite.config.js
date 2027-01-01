import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The same routes nginx.conf serves in production. GitHub's release assets send
// no CORS headers, so the browser fetches them through this origin:
//   /firmware/<repo>/<tag>/<file>              the whole file
//   /firmware-part/<start>-<end>/<repo>/...    only those bytes (see firmware.js)
const PART = /^\/firmware-part\/(\d+-\d+)\//
const github = {
  target: 'https://github.com',
  changeOrigin: true,
  followRedirects: true,
  rewrite: path => path
    .replace(PART, '/')
    .replace(/^\/firmware\//, '/')
    .replace(/^\/(scheff-[a-z0-9]+)\//, '/oumike/$1/releases/download/'),
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5180,
    strictPort: true,
    proxy: {
      '/firmware/': github,
      '/firmware-part/': {
        ...github,
        bypass: req => { req.headers.range = `bytes=${PART.exec(req.url)?.[1] ?? '0-0'}` },
      },
    },
  },
})

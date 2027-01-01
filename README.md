# scheff-web

Information site and browser-based firmware flasher for the Scheff projects:
[Zello](https://github.com/oumike/scheff-zello),
[EchoLink](https://github.com/oumike/scheff-echolink),
[M17](https://github.com/oumike/scheff-m17), Mumble, and the
[M17 LoRa bridge](https://github.com/oumike/scheff-server).

Live at <https://scheff.sumat.org>. Built the same way as
[camillia-mt-web](https://github.com/oumike/camillia-mt-web): a Vite + React
static site served by nginx in a container, published to GHCR by a manual
release workflow.

## Develop

```bash
npm install
npm run dev       # http://localhost:5180
npm test
npm run build     # static files in dist/
```

- `src/products.jsx` has one entry per tab: the wording, boards and setup steps.
- `src/devices.js` has the boards themselves, with photos and links.
- `src/firmware.js` finds releases on GitHub and builds the flasher's manifest.

## The flasher

The list of versions comes from each project's GitHub releases, so a new
firmware release needs no change here.

A release image covers the whole flash and is blank where the settings live.
Written in one piece it would wipe them, so the flasher reads the image's
partition table and writes it in parts that skip every data partition. Choosing
*Erase device* still wipes everything.

GitHub's release files send no CORS headers, so the browser fetches them through
this site. `nginx.conf` (and `vite.config.js` in development) serves:

| Path | Answers with |
| --- | --- |
| `/firmware/<repo>/<tag>/<file>` | the release file |
| `/firmware-part/<start>-<end>/<repo>/<tag>/<file>` | only those bytes of it |

## Release and deploy

Run the **Release** workflow from the Actions tab. It builds and checks the
image, publishes `ghcr.io/oumike/scheff-web` for amd64 and arm64, and tags the
release. Then, on the server, from a checkout of this repo:

```bash
./update-container.sh                 # pull :latest and recreate
./update-container.sh --tag 1.0.0     # roll back to an exact version
./update-container.sh --git-pull      # also refresh the compose file and script
```

The container listens on host port **10084**. `scheff.sumat.org` is a proxy host
in Nginx Proxy Manager pointing there over `http`. TLS ends at the proxy; the
flasher needs it, as browsers only allow Web Serial over https.

`nginx.conf` is part of the image, so changing it takes a release.

import { BOARDS } from './devices.js'

// One entry per tab, in tab order; the first is the site's front page. Facts
// come from each project's README and site/; keep them in step when it changes.

const kbd = text => <span className="kbd">{text}</span>
const out = (href, text) => <a href={href} target="_blank" rel="noreferrer">{text}</a>
const SETUP_IP = <a href="http://192.168.4.1">192.168.4.1</a>

// [board, how it is used there, overrides]
function boards(list) {
  return list.map(([id, desc, extra]) => ({ env: id, ...BOARDS[id], desc, ...extra }))
}

const versioned = repo => (env, tag) => env === 'cardputer-zero'
  ? `${repo}-${env}-${tag}_arm64.deb`
  : `${repo}-${env}-${tag}.bin`

const WAVE_CAPTION = 'The home screen on the Waveshare walkie’s 128 × 64 OLED, drawn as text.'
const ZERO_CAPTION = 'On the CardputerZero’s 320 × 170 screen.'

export const PRODUCTS = [
  {
    id: 'zello',
    path: '/',
    lead: 'Scheff for ',
    tab: 'Zello',
    name: 'Scheff for Zello',
    repo: 'scheff-zello',
    assetName: (env, tag) => env === 'cardputer-zero' ? `scheff-zello-${env}-${tag}_arm64.deb` : `scheff-zello-${env}.bin`,
    lede: 'A Zello radio that fits in your pocket. It signs in to your Zello account over Wi-Fi, joins a channel, and talks both ways through the board’s own microphone and speaker. No phone and no extra hardware.',
    screen: { left: 'My Channel', right: '82%', big: 'Alex', bottom: 'RX vol 70', caption: WAVE_CAPTION },
    photo: { src: '/screens/zello-cardputer-zero.png', width: 320, height: 170, alt: 'Scheff for Zello in My Channel, with Alex talking', caption: ZERO_CAPTION },
    features: [
      ['Push-to-talk', 'Hold the button on screen or the board’s own talk button. Prefer to tap once to start and again to stop? Turn on tap to talk.'],
      ['Text messages', 'The channel’s messages scroll by with a beep for each new one. Send your own from the device or the browser.'],
      ['Screen or browser', 'Every setting is on the touch screen and on a built-in web page. Change it in one and the other follows.'],
      ['Your channels', 'Favorites go to the top, then the channels you join most.'],
      ['Screensaver', 'A schefflera drifts round the screen showing who is talking. Audio keeps playing, and a pocket can’t wake it by accident.'],
      ['Backup', 'One YAML file holds every setting and the channel list. Download it, or save it to a microSD card.'],
    ],
    devices: boards([
      ['tdisplay-p4', <>4.1″ AMOLED touch screen. Talk with the button on screen; {kbd('BOOT')} is the screen button.</>],
      ['tdeck', <>Keyboard and trackball. Hold the trackball click to talk, or press {kbd('Space')} to start and again to stop.</>],
      ['wio-tracker-l2', <>Touch screen. Hold the GPIO0 button or tap Talk; {kbd('Wake')} is the screen button.</>],
      ['tanmatsu', 'Full keyboard. Listen and text only, as it has no microphone. Installing replaces the badge.team launcher.'],
      ['tab5', '5″ touch screen. Talk with the button on screen, and touch the screensaver to wake it.'],
      ['cardputer-adv', 'A pocket-size keyboard computer with its own speaker and microphone.'],
      ['waveshare-lr1121', <>A walkie with a small OLED and four buttons. {kbd('PTT')} talks, {kbd('MENU')} changes channel.</>,
        { note: 'Buttons only: PTT talks, MENU changes channel, BOOT and PWR change the volume. Hold MENU and BOOT for 3 seconds for the setup hotspot.' }],
      ['cardputer-zero', 'Runs Linux, so this is an app in its launcher rather than firmware.'],
    ]),
    steps: [
      ['Install and power on', <>Use the flasher above. On first boot the device starts an open Wi-Fi hotspot called {kbd('Scheff-XXXX')}.</>],
      ['Put it on your Wi-Fi', <>Join that hotspot from a phone or computer, go to {SETUP_IP}, and pick your network. Nothing pops up by itself.</>],
      ['Get a Zello developer token', <>The public Zello network needs one for devices like these. Sign in at {out('https://developers.zello.com', 'developers.zello.com')} and create it. Using Zello Work? Skip this step.</>],
      ['Enter your account', 'On the setup page, fill in your username and password, then paste the whole token. Zello Work uses your network’s name instead. Tokens expire, typically after 30 days; the device tells you when.'],
      ['Pick a channel', 'Add the channels you want by name, exactly as they are spelled, capitals included. Then hold the button and talk.'],
    ],
  },
  {
    id: 'echolink',
    path: '/echolink/',
    lead: 'Scheff for ',
    tab: 'EchoLink',
    name: 'Scheff for EchoLink',
    repo: 'scheff-echolink',
    assetName: versioned('scheff-echolink'),
    lede: 'EchoLink in your pocket. It logs in to the EchoLink directory over Wi-Fi and connects to stations, links, repeaters and conferences, talking both ways through the board’s own microphone and speaker. No PC and no radio.',
    screen: { left: 'N0CALL', right: '82%', big: '*ECHOTEST*', bottom: 'Connected vol 70', caption: WAVE_CAPTION },
    photo: { src: '/screens/echolink-cardputer-zero.png', width: 320, height: 170, alt: 'Scheff for EchoLink transmitting to the ECHOTEST conference', caption: ZERO_CAPTION },
    features: [
      ['Connect anywhere', 'Search the live directory by callsign, description or node number, then tap a station to connect. Incoming calls are answered too.'],
      ['Push-to-talk', 'The button is green when you can talk and red while the other side is talking.'],
      ['Text chat', 'Read the station’s info text and chat with the other side while you’re connected.'],
      ['Favorites', 'Star the stations you use, add your own by hand, and open straight to your favorites.'],
      ['Updates over the air', 'The device checks for new releases and installs them, verifying each one’s signature first.'],
      ['Backup', 'One XML file holds every setting and your stations. Download it, or save it to a microSD card.'],
    ],
    devices: boards([
      ['tdisplay-p4', <>4.1″ AMOLED touch screen. Hold {kbd('BOOT')} or the button on screen to talk.</>],
      ['tab5', '5″ touch screen. Hold the button on screen to talk. A USB headset works in the USB-A port.'],
      ['tdeck', <>Keyboard and touch screen. Hold {kbd('Space')} to talk.</>, { env: 'tdeck-plus', name: 'LilyGO T-Deck Plus' }],
      ['wio-tracker-l2', 'Touch screen. Hold the user button or the one on screen to talk.'],
      ['cardputer-adv', <>Keyboard. Hold {kbd('G0')}, or {kbd('Space')} when no text field has focus.</>],
      ['waveshare-lr1121', <>A walkie with a small OLED and four buttons. Hold {kbd('PTT')} for a second to call the favorite shown, then hold it to talk.</>],
      ['cardputer-zero', <>Runs Linux, so this is an app in its launcher. Hold {kbd('Space')} to talk.</>,
        { store: { name: 'CardputerZero app store', shareCode: 'SELK' } }],
    ]),
    steps: [
      ['Validate your callsign', <>EchoLink only lets licensed amateurs in. If you haven’t used it before, {out('https://secure.echolink.org/validation/', 'validate your callsign')} first and pick your EchoLink password.</>],
      ['Put it on your Wi-Fi', <>Pick your network on the device’s screen, or join its setup hotspot from a phone and go to {SETUP_IP}.</>],
      ['Enter your account', 'Your callsign and EchoLink password, with an optional name and location. Saving logs in straight away.'],
      ['Make a test call', <>Search for {kbd('ECHOTEST')} and connect. Hold the talk button, say a few words and let go: it plays you back.</>],
    ],
    note: 'Calling out usually works through a home router as is. To receive calls, forward UDP ports 5198 and 5199 to the device.',
  },
  {
    id: 'm17',
    path: '/m17/',
    lead: 'Scheff for ',
    tab: 'M17',
    name: 'Scheff for M17',
    repo: 'scheff-m17',
    assetName: versioned('scheff-m17'),
    lede: 'M17 in your pocket. It links to M17 reflectors over Wi-Fi and talks both ways in Codec 2 digital voice, through the board’s own microphone and speaker. No PC and no radio.',
    screen: { left: 'N0CALL', right: '82%', big: 'W1AW', bottom: 'RX vol 70', top: 'M17-M17 C', caption: WAVE_CAPTION },
    photo: { src: '/screens/m17-cardputer-zero.png', width: 320, height: 170, alt: 'Scheff for M17 with W1AW talking', caption: ZERO_CAPTION },
    features: [
      ['Every reflector', 'The public M17 list is downloaded once Wi-Fi is up. Search by designator, name or host, then pick a module.'],
      ['Push-to-talk', 'The button is green when you can talk and red while someone else is, and it won’t key up over them.'],
      ['Who’s on', 'The current talker in large type, and the stations heard recently. Add a QRZ.com login for names, locations and logging.'],
      ['Favorites', 'Star the reflectors you use and add your own by hand. List updates never change the ones you edited.'],
      ['Updates over the air', 'The device checks for new releases and installs them, verifying each one’s signature first.'],
      ['Backup', 'One XML file holds every setting and your reflectors. Download it, or save it to a microSD card.'],
    ],
    devices: boards([
      ['tdisplay-p4', <>4.1″ AMOLED touch screen. Hold {kbd('BOOT')} or the button on screen to talk.</>],
      ['tab5', '5″ touch screen. Hold the button on screen to talk. A USB headset works in the USB-A port.'],
      ['tanmatsu', <>Full keyboard. Hold {kbd('Space')} or {kbd('F1')} to talk. It has no microphone: plug in a USB headset.</>],
      ['tdeck', <>Keyboard and touch screen. Hold {kbd('Space')} to talk.</>],
      ['wio-tracker-l2', 'Touch screen. Hold the user button or the one on screen to talk.'],
      ['cardputer-adv', <>Keyboard. Hold {kbd('G0')}, or {kbd('Space')} when no text field has focus.</>],
      ['waveshare-lr1121', <>A walkie with a small OLED and four buttons. Hold {kbd('PTT')} to talk; {kbd('MENU')} picks a reflector and module.</>,
        { note: 'Buttons only: set Wi-Fi and your callsign on the web page. Hold MENU and BOOT for 3 seconds for the setup hotspot.' }],
      ['cardputer-zero', <>Runs Linux, so this is an app in its launcher. Hold {kbd('Space')} to talk.</>],
    ]),
    steps: [
      ['Have a callsign', 'M17 reflectors are for licensed amateurs. There’s no account to register: your callsign goes out with every transmission.'],
      ['Put it on your Wi-Fi', <>Pick your network on the device’s screen, or join its setup hotspot from a phone and go to {SETUP_IP}.</>],
      ['Enter your callsign', <>Up to nine characters, such as {kbd('N0CALL')} or {kbd('EA/G4KLX-7')}.</>],
      ['Link a reflector', 'Search or browse, pick a reflector and a module. Listen first, then hold the talk button to call.'],
    ],
  },
  {
    id: 'mumble',
    path: '/mumble/',
    lead: 'Scheff for ',
    tab: 'Mumble',
    name: 'Scheff for Mumble',
    repo: null, // not on GitHub yet: no source, release or license links
    lede: 'A push-to-talk handheld for your own Mumble server. It connects over Wi-Fi, joins a channel, and talks both ways through the board’s own microphone and speaker. No phone and no extra hardware.',
    screen: { left: 'Lobby', right: '82%', big: 'Ann +2', bottom: 'Linked vol 70', caption: WAVE_CAPTION },
    features: [
      ['Your own server', 'Save up to 16 Mumble servers, each with its favorite channels, and switch between them.'],
      ['Push-to-talk', 'Hold PTT to talk, or turn on tap to talk to start and stop with a press.'],
      ['Who’s talking', 'The screen shows the talker’s name and how many are in the channel, and the board buzzes when someone starts.'],
      ['Certificates checked', 'Every connection is encrypted. A self-signed certificate is remembered, and the device refuses to connect if it changes.'],
      ['Set up in a browser', 'The device serves its own page for Wi-Fi, servers and the live channel tree.'],
      ['Backup', 'One YAML file holds the settings and your servers.'],
    ],
    devices: boards([
      ['waveshare-lr1121', <>A walkie with a small OLED and four buttons. Hold {kbd('PTT')} to talk; {kbd('MENU')} steps through favorite channels.</>],
    ]),
    steps: [
      ['Put it on your Wi-Fi', <>Join the {kbd('Scheff-XXXX')} hotspot, go to {SETUP_IP}, and enter the access code from the screen. Then pick your network.</>],
      ['Add your server', 'Enter its host, port and your username, plus the password if it needs one, and press Connect.'],
      ['Join a channel', 'Pick one from the live channel tree, and star the ones you want on the MENU button.'],
    ],
  },
  {
    id: 'server',
    path: '/server/',
    lead: 'Scheff ',
    tab: 'Server',
    name: 'Scheff Server',
    repo: 'scheff-server',
    assetName: versioned('scheff-server'),
    lede: 'M17 on walkies that need no internet. A Heltec V4 at home stays linked to an M17 reflector over Wi-Fi and carries its voice to and from your walkies over LoRa.',
    screen: { left: 'M17-M17 C', right: '', big: 'N0CALL', under: 'on a walkie', bottom: '920.5  1 walkie', caption: 'The status screen on a Heltec V4’s OLED, drawn as text.' },
    photo: { src: '/screens/server-v4-expansion.png', width: 240, height: 320, alt: 'The bridge linked to M17-M17 C, with N0CALL talking on a walkie', caption: 'On the Heltec V4 expansion kit’s 240 × 320 touch screen.' },
    features: [
      ['Both ways', 'Reflector voice goes out over LoRa, and a walkie’s voice goes to the reflector under its own callsign.'],
      ['One talker at a time', 'A walkie asks before it talks. The bridge says no while the reflector or another walkie is talking.'],
      ['Your walkies only', 'Walkies you haven’t added can’t transmit to the reflector. A new one shows up on the setup page as soon as it tries.'],
      ['Any radio settings', 'Frequency, bandwidth, spreading factor and the rest, with a check that voice still fits.'],
      ['Parrot test', 'Ask the reflector to play your walkie back to you, if it supports that.'],
      ['Stays linked', 'It relinks by itself after an outage, and installs signed updates from its setup page.'],
    ],
    devices: boards([
      ['heltec-v4-expansion', 'The bridge with a 320 × 240 touch screen.'],
      ['heltec-v4', 'The bare board, with its status on the built-in 128 × 64 OLED.',
        { note: 'One button: press it for the setup page’s address and login, or hold it 3 seconds for the setup hotspot.' }],
    ]),
    devicesIntro: 'These are the bridge. The walkie at the other end is the Waveshare ESP32-S3-LR1121-OLED-1.54 running Scheff for M17; its LoRa mode is coming in the next release.',
    steps: [
      ['Attach the antenna first', 'Never power the board without its LoRa antenna: transmitting without one can damage the amplifier.'],
      ['Put it on your Wi-Fi', <>Join the {kbd('Scheff-Server-XXXX')} hotspot, go to {SETUP_IP} and sign in with {kbd('admin')} and {kbd('password')}. Change that password, then pick your network.</>],
      ['Enter a callsign and choose a reflector', 'M17 reflectors are for licensed amateurs.'],
      ['Add your walkies', 'Give each walkie the same radio settings and press talk once. It appears on the setup page, ready to add.'],
    ],
  },
]

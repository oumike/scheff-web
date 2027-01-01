// The boards, once. products.js says which ones each firmware runs on and how
// you talk on them there. Photos are the sellers'.
const photo = file => `/devices/${file}`

export const BOARDS = {
  'tdisplay-p4': {
    name: 'LilyGO T-Display-P4', chip: 'ESP32-P4', image: photo('tdisplay-p4.png'),
    link: 'https://lilygo.cc/products/t-display-p4',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/lilygo-t-display-p4' },
  },
  tab5: {
    name: 'M5Stack Tab5', chip: 'ESP32-P4', image: photo('tab5.jpg'),
    link: 'https://docs.m5stack.com/en/core/Tab5',
    buy: { seller: 'M5Stack', href: 'https://shop.m5stack.com/products/m5stack-tab5-iot-development-kit-esp32-p4' },
  },
  tanmatsu: {
    name: 'Nicolai Electronics Tanmatsu', chip: 'ESP32-P4', image: photo('tanmatsu.jpg'),
    link: 'https://shop.nicolaielectronics.nl/',
    buy: { seller: 'Nicolai Electronics', href: 'https://shop.nicolaielectronics.nl/' },
    note: 'Installing replaces the launcher; recovery.tanmatsu.cloud puts it back. The board shows two ports: if the flasher finds an ESP32-C6, connect again and pick the other one.',
  },
  tdeck: {
    name: 'LilyGO T-Deck / T-Deck Plus', chip: 'ESP32-S3', image: photo('tdeck.png'),
    link: 'https://www.lilygo.cc/products/t-deck',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/lilygo-t-deck-portable-microcontroller-programmer-lora-915-mhz-h642' },
  },
  'wio-tracker-l2': {
    name: 'Seeed Wio Tracker L2', chip: 'ESP32-S3', image: photo('wio-tracker-l2.jpg'),
    link: 'https://www.seeedstudio.com/Wio-Tracker-L2-Pro-for-Meshtastic-p-0000.html',
    buy: { seller: 'Seeed Studio', href: 'https://www.seeedstudio.com/Wio-Tracker-L2-Pro-for-Meshtastic-p-0000.html' },
  },
  'cardputer-adv': {
    name: 'M5Stack Cardputer-Adv', chip: 'ESP32-S3', image: photo('cardputer-adv.png'),
    link: 'https://docs.m5stack.com/en/core/Cardputer-Adv',
    buy: { seller: 'M5Stack', href: 'https://shop.m5stack.com/products/m5stack-cardputer-adv-version-esp32-s3' },
  },
  'waveshare-lr1121': {
    name: 'Waveshare ESP32-S3-LR1121-OLED-1.54', chip: 'ESP32-S3', image: photo('waveshare-lr1121.jpg'),
    link: 'https://www.waveshare.com/esp32-s3-lr1121-oled-1.54.htm',
    buy: { seller: 'Waveshare', href: 'https://www.waveshare.com/esp32-s3-lr1121-oled-1.54.htm' },
  },
  'cardputer-zero': {
    name: 'M5Stack CardputerZero', chip: 'Linux', image: photo('cardputer-zero.png'), linux: true,
    link: 'https://shop.m5stack.com/pages/m5-cardputerzero',
    buy: { seller: 'M5Stack', href: 'https://shop.m5stack.com/pages/m5-cardputerzero' },
  },
  'heltec-v4-expansion': {
    name: 'Heltec V4 with the expansion kit', chip: 'ESP32-S3', image: photo('heltec-v4-expansion-kit.png'),
    link: 'https://heltec.org/',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/heltec-wifi-lora-32v4-esp32s3-sx1262-lora-node-meshtastic-lorawan' },
  },
  'heltec-v4': {
    name: 'Heltec V4 on its own', chip: 'ESP32-S3', image: photo('heltec-v4.png'),
    link: 'https://heltec.org/project/wifi-lora-32-v4/',
    buy: { seller: 'Rokland', href: 'https://store.rokland.com/products/heltec-wifi-lora-32v4-esp32s3-sx1262-lora-node-meshtastic-lorawan' },
  },
}

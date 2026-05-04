const fs = require('fs')
const zlib = require('zlib')
const path = require('path')

function createPng(width, height, r, g, b) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  const crcTable = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let j = 0; j < 8; j++) c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    crcTable[i] = c
  }
  function crc32(buf) {
    let c = 0xffffffff
    for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
    return (c ^ 0xffffffff) >>> 0
  }
  function chunk(type, data) {
    const len = Buffer.allocUnsafe(4)
    len.writeUInt32BE(data.length, 0)
    const typeB = Buffer.from(type, 'ascii')
    const crcB = Buffer.allocUnsafe(4)
    crcB.writeUInt32BE(crc32(Buffer.concat([typeB, data])), 0)
    return Buffer.concat([len, typeB, data, crcB])
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8; ihdr[9] = 2 // 8-bit RGB

  const rowLen = 1 + width * 3
  const raw = Buffer.alloc(height * rowLen)
  for (let y = 0; y < height; y++) {
    raw[y * rowLen] = 0
    for (let x = 0; x < width; x++) {
      const i = y * rowLen + 1 + x * 3
      raw[i] = r; raw[i + 1] = g; raw[i + 2] = b
    }
  }

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const outDir = path.join(__dirname, '..', 'public', 'images')
fs.mkdirSync(outDir, { recursive: true })

const images = [
  { name: 'product-pro.png',          w: 800, h: 500, rgb: [12, 20, 25] },
  { name: 'product-industrial.png',   w: 800, h: 500, rgb: [12, 20, 25] },
  { name: 'product-compact.png',      w: 800, h: 500, rgb: [12, 20, 25] },
  { name: 'battery-conventional.png', w: 600, h: 380, rgb: [8,  14, 18] },
  { name: 'battery-lithium.png',      w: 600, h: 380, rgb: [12, 20, 25] },
]

images.forEach(({ name, w, h, rgb }) => {
  fs.writeFileSync(path.join(outDir, name), createPng(w, h, rgb[0], rgb[1], rgb[2]))
  console.log(`✓ ${name}`)
})

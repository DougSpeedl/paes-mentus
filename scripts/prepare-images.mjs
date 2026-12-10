// Gera as imagens otimizadas em public/ a partir dos originais em assets-src/.
// Rodar: node scripts/prepare-images.mjs
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const SRC = 'assets-src/'
mkdirSync('public/produtos', { recursive: true })
mkdirSync('public/fotos', { recursive: true })
mkdirSync('public/marca', { recursive: true })

const packs = ['brioche', 'roseta', 'sem-casca', 'tradicional', 'leite', 'hot-dog', 'hamburguer']
for (const p of packs) {
  const trimmed = await sharp(`${SRC}pack-${p}.png`).trim().toBuffer()
  for (const h of [480, 960]) {
    await sharp(trimmed).resize({ height: h, width: h, fit: 'inside' }).webp({ quality: 82, alphaQuality: 90 }).toFile(`public/produtos/${p}-${h}.webp`)
  }
  await sharp(`${SRC}tabela-${p}.jpg`).webp({ quality: 85 }).toFile(`public/produtos/tabela-${p}.webp`)
}

for (const f of ['frota', 'linha-fatia', 'mesa', 'gourmet', 'forno', 'fornada']) {
  for (const w of [640, 1280]) {
    await sharp(`${SRC}foto-${f}.jpg`).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/fotos/${f}-${w}.webp`)
  }
}
await sharp(`${SRC}selo-30-anos.png`).resize(480).webp({ quality: 85 }).toFile('public/marca/selo-30-anos.webp')

// Logo: recorta o "Pães Mentu's" da arte e tira o fundo mostarda pela cor.
const box = { left: 125, top: 372, width: 425, height: 124 }
const { data, info } = await sharp(`${SRC}arte-marca.png`).extract(box).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const mustard = [0xda, 0x94, 0x01]
const brown = [0x5f, 0x32, 0x2d]
const span = Math.hypot(...mustard.map((c, i) => c - brown[i]))
const alpha = Buffer.alloc(info.width * info.height)
for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const i = (y * info.width + x) * 3
    const px = [data[i], data[i + 1], data[i + 2]]
    const dm = Math.hypot(...px.map((c, k) => c - mustard[k]))
    let a = Math.min(1, Math.max(0, (dm / span - 0.18) / 0.62))
    // o pão da arte invade o canto superior direito: fora
    const gx = x + box.left, gy = y + box.top
    if (gx > 440 && gy < 397) a = 0
    if (gx > 528 && gy < 420) a = 0
    alpha[y * info.width + x] = Math.round(a * 255)
  }
}
async function logo(color, file) {
  const solid = await sharp({ create: { width: info.width, height: info.height, channels: 3, background: color } }).raw().toBuffer()
  // uma etapa por vez: juntar o alfa, ampliar 2x e só então cortar as bordas vazias
  const rgba = await sharp(solid, { raw: { width: info.width, height: info.height, channels: 3 } })
    .joinChannel(alpha, { raw: { width: info.width, height: info.height, channels: 1 } })
    .png()
    .toBuffer()
  const big = await sharp(rgba).resize({ width: info.width * 2, kernel: 'lanczos3' }).png().toBuffer()
  await sharp(big).trim({ threshold: 10 }).png({ compressionLevel: 9 }).toFile(file)
}
await logo('#5f322d', 'public/marca/logo-mentus.png')
await logo('#f3ece4', 'public/marca/logo-mentus-claro.png')
await logo('#da9401', 'public/marca/logo-mentus-mostarda.png')
console.log('imagens prontas')

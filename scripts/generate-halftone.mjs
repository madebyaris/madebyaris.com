#!/usr/bin/env node
/**
 * Generates the halftone artwork in public/halftone/ from public/aris.png.
 *
 * Method: crop the source, mask out everything that is not Aris, resize the
 * masked grayscale to a dot grid, then draw one circle per cell. The circle
 * radius comes from the square root of the normalised tone, so mid-tones stay
 * readable at small sizes.
 *
 * Tone rule (getting this backwards makes a photo negative):
 * - "light" mode (light ink on a dark ground): bright areas get the big dots.
 * - "dark" mode (dark ink on a light ground): dark areas get the big dots.
 *
 * Run with: node scripts/generate-halftone.mjs
 * Requires only sharp, which is already a project dependency.
 */
import sharp from 'sharp'
import { mkdir, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = path.join(root, 'public/aris.png')
const OUT_DIR = path.join(root, 'public/halftone')

// Silhouette of Aris in the source photo (595x734). The ceiling and lamp fall
// outside it and never produce dots.
const MASK_POLYGON = [
  [300, 252], [325, 235], [355, 229], [382, 233], [405, 246], [424, 270],
  [436, 302], [442, 340], [443, 380], [436, 420], [423, 455], [410, 480],
  [432, 490], [458, 500], [482, 522], [520, 558], [556, 600], [594, 655],
  [594, 733], [15, 733], [55, 605], [105, 558], [180, 530], [238, 516],
  [260, 505], [267, 482], [258, 452], [247, 428], [240, 402], [243, 370],
  [252, 338], [268, 305], [283, 275],
]

function pointInPolygon(x, y, poly) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    const crosses = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi
    if (crosses) inside = !inside
  }
  return inside
}

function buildMaskBuffer(width, height) {
  const mask = Buffer.alloc(width * height * 3)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const v = pointInPolygon(x, y, MASK_POLYGON) ? 255 : 0
      const idx = (y * width + x) * 3
      mask[idx] = v
      mask[idx + 1] = v
      mask[idx + 2] = v
    }
  }
  return mask
}

const SUBJECTS = [
  {
    name: 'portrait',
    crop: { left: 200, top: 205, width: 300, height: 440 },
    cols: 75,
    ink: '#FFFFFF',
    paper: '#3A57FC',
    mode: 'light',
  },
  {
    name: 'face',
    crop: { left: 225, top: 215, width: 240, height: 285 },
    cols: 48,
    ink: '#3A57FC',
    paper: '#FFF8EE',
    mode: 'dark',
  },
  {
    name: 'brooch',
    crop: { left: 355, top: 465, width: 175, height: 175 },
    cols: 52,
    ink: '#0B0C0E',
    paper: '#FFAC51',
    mode: 'dark',
  },
  {
    name: 'eyes',
    crop: { left: 250, top: 300, width: 190, height: 120 },
    cols: 48,
    ink: '#3A57FC',
    paper: '#FFF8EE',
    mode: 'dark',
  },
]

const CELL = 10

async function renderSubject(source, maskBuffer, meta, subject) {
  const { crop, cols, ink, paper, mode } = subject
  const rows = Math.round((cols * crop.height) / crop.width)

  const gray = await source
    .clone()
    .extract(crop)
    .resize(cols, rows)
    .grayscale()
    .raw()
    .toBuffer()

  const mask = await sharp(maskBuffer, { raw: { width: meta.width, height: meta.height, channels: 3 } })
    .extract(crop)
    .resize(cols, rows)
    .grayscale()
    .raw()
    .toBuffer()

  const circles = []
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (mask[y * cols + x] < 128) continue
      const lum = gray[y * cols + x]
      const v = Math.min(1, Math.max(0, (lum - 18) / 150))
      const tone = mode === 'light' ? v ** 0.75 : (1 - v) ** 1.3
      const maxR = (mode === 'light' ? 0.6 : 0.66) * CELL
      const r = Math.sqrt(tone) * maxR
      if (r < 0.1 * CELL) continue
      const cx = x * CELL + CELL / 2
      const cy = y * CELL + CELL / 2
      circles.push(`<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}"/>`)
    }
  }

  const width = cols * CELL
  const height = rows * CELL
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<rect width="${width}" height="${height}" fill="${paper}"/>`,
    `<g fill="${ink}">${circles.join('')}</g>`,
    '</svg>',
  ].join('')

  const svgBuffer = Buffer.from(svg)
  const webp2x = await sharp(svgBuffer)
    .resize(width * 2, height * 2)
    .webp({ lossless: true })
    .toBuffer()

  // Always emit .webp: consumers import the .webp files, so an .svg
  // winning on size must never change the extension out from under them.
  const ext = 'webp'
  await writeFile(path.join(OUT_DIR, `${subject.name}.${ext}`), webp2x)
  await rm(path.join(OUT_DIR, `${subject.name}.svg`), { force: true })
  console.log(
    `${subject.name}: ${cols}x${rows} grid, ${circles.length} dots, ` +
      `svg ${(svgBuffer.length / 1024).toFixed(1)}KB vs webp2x ${(webp2x.length / 1024).toFixed(1)}KB -> kept .${ext}`,
  )
  return { name: subject.name, ext, width, height }
}

function kawungSvg(ink = '#5B76FF') {
  // Kawung: four overlapping petal ellipses around a centre, drawn from geometry.
  const petals = [0, 90, 180, 270]
    .map((deg) => `<ellipse cx="300" cy="168" rx="98" ry="168" transform="rotate(${deg} 300 300)"/>`)
    .join('')
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">`,
    `<g fill="none" stroke="${ink}" stroke-width="12">${petals}</g>`,
    `<circle cx="300" cy="300" r="26" fill="${ink}"/>`,
    '</svg>',
  ].join('')
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  const source = sharp(SOURCE)
  const meta = await source.metadata()
  if (!meta.width || !meta.height) throw new Error('Could not read source image size')
  const maskBuffer = buildMaskBuffer(meta.width, meta.height)

  const results = []
  for (const subject of SUBJECTS) {
    results.push(await renderSubject(source, maskBuffer, meta, subject))
  }

  const kawungWebp = await sharp(Buffer.from(kawungSvg()))
    .resize(1200, 1200)
    .webp({ lossless: true })
    .toBuffer()
  await writeFile(path.join(OUT_DIR, 'kawung.webp'), kawungWebp)
  await rm(path.join(OUT_DIR, 'kawung.svg'), { force: true })
  console.log(`kawung: geometry, ${(kawungWebp.length / 1024).toFixed(1)}KB -> kept .webp`)
  results.push({ name: 'kawung', ext: 'webp', width: 1200, height: 1200 })

  // Pale variant for cobalt hero backgrounds, where #5B76FF would disappear.
  const kawungLight = await sharp(Buffer.from(kawungSvg('#B9C6FF')))
    .resize(1200, 1200)
    .webp({ lossless: true })
    .toBuffer()
  await writeFile(path.join(OUT_DIR, 'kawung-light.webp'), kawungLight)
  console.log(`kawung-light: geometry, ${(kawungLight.length / 1024).toFixed(1)}KB -> kept .webp`)
  results.push({ name: 'kawung-light', ext: 'webp', width: 1200, height: 1200 })

  console.log('\nAssets:')
  for (const r of results) console.log(`  public/halftone/${r.name}.${r.ext} (${r.width}x${r.height})`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

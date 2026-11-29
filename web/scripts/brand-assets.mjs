// Regenerates the Fleetpocket brand assets from docs/brand/fleetpocket-mark.svg.
// Run: node web/scripts/brand-assets.mjs (from the repo root or web/).
import sharp from 'sharp'
import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const src = join(root, 'docs/brand/fleetpocket-mark.svg')
const brand = join(root, 'docs/brand')
const icons = join(root, 'web/public/icons')
const pub = join(root, 'web/public/brand')
mkdirSync(icons, { recursive: true })
mkdirSync(pub, { recursive: true })

const NAVY = '#1B2F5B'
const GROUND = '#ECEFF4'
const INK = '#141B2D'
const MUTED = '#566078'

const png = (img) => img.png({ compressionLevel: 9 })
const mark = (size) => sharp(src, { density: Math.max(72, Math.ceil((size / 64) * 72 * 2)) }).resize(size, size)

/** The mark centred on a full-bleed navy square at `fill` of its size (maskable and Apple icons). */
async function bleed(size, fill, out) {
  const inner = Math.round(size * fill)
  const img = await mark(inner).png().toBuffer()
  await png(sharp({ create: { width: size, height: size, channels: 4, background: NAVY } }).composite([{ input: img, left: (size - inner) >> 1, top: (size - inner) >> 1 }])).toFile(out)
}

// The vector mark itself, for the app header (src/components/Logo.tsx).
copyFileSync(src, join(pub, 'mark.svg'))

// App icons and favicons: the rounded mark on transparency.
for (const [size, out] of [
  [512, join(icons, 'icon-512.png')],
  [192, join(icons, 'icon-192.png')],
  [32, join(icons, 'favicon-32.png')],
  [16, join(icons, 'favicon-16.png')],
  [512, join(brand, 'fleetpocket-icon-512.png')],
  [192, join(brand, 'fleetpocket-icon-192.png')],
  [32, join(brand, 'fleetpocket-icon-32.png')],
  [16, join(brand, 'fleetpocket-icon-16.png')],
]) {
  await png(mark(size)).toFile(out)
}

// Apple rounds its own corners; maskable icons keep the sails inside the 80 % safe zone.
await bleed(180, 0.9, join(icons, 'apple-touch-icon.png'))
await bleed(180, 0.9, join(brand, 'fleetpocket-icon-180.png'))
await bleed(512, 0.78, join(icons, 'maskable-512.png'))

// OpenGraph card: 1200x630, the mark on the left, wordmark and line on the ground colour.
const card = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${GROUND}"/>
  <text x="430" y="290" font-family="Gloock, Georgia, 'Times New Roman', serif" font-size="96" fill="${INK}">Fleetpocket</text>
  <text x="432" y="356" font-family="Figtree, 'Helvetica Neue', Arial, sans-serif" font-size="34" fill="${MUTED}">Run a fleet of coding agents</text>
  <text x="432" y="400" font-family="Figtree, 'Helvetica Neue', Arial, sans-serif" font-size="34" fill="${MUTED}">on your own machines.</text>
  <text x="432" y="460" font-family="'JetBrains Mono', Menlo, monospace" font-size="26" fill="${NAVY}">Claude Code · Codex · Cursor</text>
</svg>`)
await sharp(card)
  .composite([{ input: await mark(300).png().toBuffer(), left: 90, top: 165 }])
  .jpeg({ quality: 86 })
  .toFile(join(brand, 'fleetpocket-og.jpg'))
console.log('brand assets written')

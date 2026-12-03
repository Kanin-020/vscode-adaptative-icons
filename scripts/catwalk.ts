/**
 * Generates assets/catwalk.webp with diagonal bands, from light to dark.
 */

import { Buffer } from 'node:buffer'
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import { exit } from 'node:process'
import { consola } from 'consola'
import { launch } from 'puppeteer'
import sharp from 'sharp'
import { compileIcon } from '~/utils/icons'
import { getDefaultTheme } from './defaultThemes'

const OUT = 'assets/catwalk.webp'
const HEIGHT = 1200
const WIDTH = 2100
const SOURCE = resolve('icons', 'css-variables')

const themes = await Promise.all([
  getDefaultTheme('light-modern'),
  getDefaultTheme('solarized-light'),
  getDefaultTheme('monokai'),
  getDefaultTheme('dark-modern'),
])

const variants = themes.map(theme => ({
  name: theme.slug,
  theme,
  compile: (svg: string) => compileIcon(svg, theme.palette, { monochrome: false }),
}))

type Variant = (typeof variants)[number]

const allIcons = await readdir(SOURCE)
const fileIcons = allIcons
  .filter(i => !i.startsWith('folder_') && !i.startsWith('_'))
  .toSorted(() => 0.5 - Math.random())
const svgs = Object.fromEntries(await Promise.all(
  allIcons.map(async i => [i, await readFile(join(SOURCE, i), 'utf8')] as const),
))

function generateIcons() {
  return Array.from({ length: 6 })
    .flatMap(() => fileIcons)
}

function generateHtml(variant: Variant) {
  const icons = generateIcons()

  return `
  <html>
    <head>
      <style>
        body {
          color: ${variant.theme.palette.text};
          background-color: ${variant.theme.palette.base};
        }
        .icon {
          width: 96px;
          height: 96px;
        }
        .grid {
          transform: rotate(-30deg) translate(0%, -50%);
          width: 200%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }
      </style>
    </head>
    <body>
      <div class="grid">
        ${icons.map(i => `<img class="icon" src="data:image/svg+xml,${encodeURIComponent(variant.compile(svgs[i]))}">`).join('\n')}
      </div>
    </body>
  </html>
`
}

try {
  consola.info('Generating preview...')

  const tmp = await mkdtemp(join(tmpdir(), sep))

  const images = await Promise.all(variants.map(async (variant) => {
    const htmlPath = join(tmp, `${variant.name}.html`)
    const screenshotPath = join(tmp, `${variant.name}.png`) as `${string}.png`

    await writeFile(htmlPath, generateHtml(variant))

    const browser = await launch({ args: ['--no-sandbox'] })
    const page = await browser.newPage()

    await page.setViewport({
      width: WIDTH,
      height: HEIGHT,
      deviceScaleFactor: 3,
    })

    await page.goto(`file://${htmlPath}`)
    await page.screenshot({ path: screenshotPath })

    await browser.close()
    return screenshotPath
  }))

  // Diagonal cuts matching the original artwork: boundaries at 525, 1050 and
  // 1575 px, shifted +270 px at the top and -270 px at the bottom.
  const SLANT = 0.45
  const boundaries = themes.slice(0, -1).map((_, i) => (WIDTH / themes.length) * (i + 1))

  function boundary(index: number, y: number) {
    return boundaries[index] + SLANT * (HEIGHT / 2 - y)
  }

  function bandMask(index: number) {
    const leftTop = index === 0 ? 0 : boundary(index - 1, 0)
    const rightTop = index === themes.length - 1 ? WIDTH : boundary(index, 0)
    const rightBottom = index === themes.length - 1 ? WIDTH : boundary(index, HEIGHT)
    const leftBottom = index === 0 ? 0 : boundary(index - 1, HEIGHT)

    const points = [
      leftTop,
      0,
      rightTop,
      0,
      rightBottom,
      HEIGHT,
      leftBottom,
      HEIGHT,
    ].join(' ')

    return Buffer.from(`
      <svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
        <polygon points="${points}" fill="#fff" stroke="#fff" stroke-width="2"/>
      </svg>
    `)
  }

  const layers = await Promise.all(
    images.map(async (img, i) => ({
      input: await sharp(img)
        .resize(WIDTH, HEIGHT)
        .ensureAlpha()
        .composite([{ input: bandMask(i), blend: 'dest-in' }])
        .png()
        .toBuffer(),
      top: 0,
      left: 0,
    })),
  )

  await sharp({
    create: {
      width: WIDTH,
      height: HEIGHT,
      channels: 4,
      background: themes[themes.length - 1].palette.base,
    },
  })
    .composite(layers)
    .webp()
    .toFile(OUT)

  await rm(tmp, { recursive: true })

  consola.success('Preview generated.')
}
catch (error) {
  consola.error('Preview generation failed: ', error)
  exit(1)
}

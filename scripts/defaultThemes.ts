import type { ColorName } from '~/types/colorName'
import type { RawTheme } from '~/utils/themePalette'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseJsonc } from '~/utils/jsonc'
import { palettes } from '~/utils/palettes'
import { derivePalette } from '~/utils/themePalette'

const REF = 'main'
const BASE = `https://raw.githubusercontent.com/microsoft/vscode/${REF}/`
const CACHE = join('node_modules', '.cache', 'adaptative-icons', 'themes')

/**
 * Default theme available for previews
 */
export interface DefaultTheme {
  name: string
  slug: string
  kind: 'dark' | 'light'
  palette: Record<ColorName, string>
}

/**
 * Themes shipped with VS Code
 */
const THEMES = [
  { name: 'Dark Modern', slug: 'dark-modern', kind: 'dark', path: 'extensions/theme-defaults/themes/dark_modern.json' },
  { name: 'Light Modern', slug: 'light-modern', kind: 'light', path: 'extensions/theme-defaults/themes/light_modern.json' },
  { name: 'Quiet Light', slug: 'quiet-light', kind: 'light', path: 'extensions/theme-quietlight/themes/quietlight-color-theme.json' },
  { name: 'Solarized Light', slug: 'solarized-light', kind: 'light', path: 'extensions/theme-solarized-light/themes/solarized-light-color-theme.json' },
  { name: 'Kimbie Dark', slug: 'kimbie-dark', kind: 'dark', path: 'extensions/theme-kimbie-dark/themes/kimbie-dark-color-theme.json' },
  { name: 'Monokai', slug: 'monokai', kind: 'dark', path: 'extensions/theme-monokai/themes/monokai-color-theme.json' },
  { name: 'Monokai Dimmed', slug: 'monokai-dimmed', kind: 'dark', path: 'extensions/theme-monokai-dimmed/themes/dimmed-monokai-color-theme.json' },
  { name: 'Red', slug: 'red', kind: 'dark', path: 'extensions/theme-red/themes/Red-color-theme.json' },
  { name: 'Solarized Dark', slug: 'solarized-dark', kind: 'dark', path: 'extensions/theme-solarized-dark/themes/solarized-dark-color-theme.json' },
  { name: 'Tomorrow Night Blue', slug: 'tomorrow-night-blue', kind: 'dark', path: 'extensions/theme-tomorrow-night-blue/themes/tomorrow-night-blue-color-theme.json' },
  { name: 'Abyss', slug: 'abyss', kind: 'dark', path: 'extensions/theme-abyss/themes/abyss-color-theme.json' },
  { name: 'Dark High Contrast', slug: 'dark-high-contrast', kind: 'dark', path: 'extensions/theme-defaults/themes/hc_black.json' },
  { name: 'Light High Contrast', slug: 'light-high-contrast', kind: 'light', path: 'extensions/theme-defaults/themes/hc_light.json' },
] as const

let themes: Promise<DefaultTheme[]> | undefined

/**
 * Download the VS Code default themes and derive their palettes
 * @returns themes available for previews
 */
export function getDefaultThemes() {
  themes ??= Promise.all(THEMES.map(async ({ kind, name, path, slug }) => {
    const theme = await download(new URL(path, BASE).toString())
    return { name, slug, kind, palette: derivePalette(theme, palettes[kind]) }
  }))

  return themes
}

/**
 * Find a default theme by slug
 * @param slug theme slug, e.g. `dark-modern`
 * @returns theme with its derived palette
 */
export async function getDefaultTheme(slug: string) {
  const theme = (await getDefaultThemes()).find(theme => theme.slug === slug)
  if (!theme)
    throw new Error(`Unknown default theme: ${slug}`)

  return theme
}

/**
 * Read a theme file, resolving its `include` chain
 * @param url theme file location
 * @param seen already read themes, to avoid circular includes
 * @returns merged theme
 */
async function download(url: string, seen = new Set<string>()): Promise<RawTheme> {
  if (seen.has(url))
    return {}
  seen.add(url)

  const theme = parseJsonc<RawTheme>(await fetchTheme(url))
  const included = typeof theme.include === 'string'
    ? await download(new URL(theme.include, url).toString(), seen)
    : {}

  return {
    ...included,
    ...theme,
    colors: { ...included.colors, ...theme.colors },
    settings: [...(included.settings ?? []), ...(theme.settings ?? [])],
    tokenColors: [...(included.tokenColors ?? []), ...(theme.tokenColors ?? [])],
  }
}

/**
 * Fetch a theme file, using the local cache when available
 * @param url theme file location
 * @returns file content
 */
async function fetchTheme(url: string) {
  const cachePath = join(CACHE, `${createHash('sha1').update(url).digest('hex')}.json`)

  if (existsSync(cachePath))
    return readFile(cachePath, 'utf8')

  const response = await fetch(url)
  if (!response.ok)
    throw new Error(`Failed to download ${url}: ${response.status} ${response.statusText}`)

  const content = await response.text()
  await mkdir(CACHE, { recursive: true })
  await writeFile(cachePath, content)

  return content
}

import type { ColorName } from '~/types/colorName'

/**
 * Raw theme token rule (TextMate)
 */
export interface RawTokenColor {
  scope?: string | string[]
  settings?: {
    background?: string
    foreground?: string
  }
}

/**
 * Raw theme file, after resolving includes
 */
export interface RawTheme {
  colors?: Record<string, string>
  include?: string
  settings?: RawTokenColor[]
  tokenColors?: RawTokenColor[]
  uiTheme?: string
}

type AccentName = 'blue' | 'green' | 'orange' | 'pink' | 'purple' | 'red' | 'yellow'

/**
 * Canonical hue of each palette accent
 */
const TARGET_HUES: Record<AccentName, number> = {
  red: 0,
  orange: 30,
  yellow: 52,
  green: 135,
  blue: 195,
  purple: 275,
  pink: 330,
}

/**
 * Order in which accents claim theme colors
 */
const ACCENT_ORDER: AccentName[] = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink']

/**
 * Palette entry used when the theme has no color for an accent
 */
const FALLBACK_NAMES: Record<AccentName, ColorName> = {
  blue: 'teal',
  green: 'green',
  orange: 'peach',
  pink: 'pink',
  purple: 'mauve',
  red: 'red',
  yellow: 'yellow',
}

/**
 * Theme color ids that usually hold accent colors
 */
const ACCENT_COLOR_IDS = [
  'charts.red',
  'charts.orange',
  'charts.yellow',
  'charts.green',
  'charts.blue',
  'charts.purple',
  'terminal.ansiRed',
  'terminal.ansiYellow',
  'terminal.ansiGreen',
  'terminal.ansiBlue',
  'terminal.ansiMagenta',
  'terminal.ansiCyan',
  'editorBracketHighlight.foreground1',
  'editorBracketHighlight.foreground2',
  'editorBracketHighlight.foreground3',
  'editorBracketHighlight.foreground4',
  'editorBracketHighlight.foreground5',
  'editorBracketHighlight.foreground6',
]

/**
 * Maximum hue distance accepted when matching an accent
 */
const MAX_HUE_DISTANCE = 45

/**
 * Build a ColorName palette from a color theme definition
 * @param theme resolved theme (colors + token rules)
 * @param fallback palette used for values the theme does not define
 * @returns palette matching the theme
 */
export function derivePalette(
  theme: RawTheme,
  fallback: Record<ColorName, string>,
): Record<ColorName, string> {
  const colors = theme.colors ?? {}
  const rules = [...(theme.settings ?? []), ...(theme.tokenColors ?? [])]
  const globalRule = rules.find(rule => !rule.scope)

  // nothing to derive from, keep the palette for the current theme kind
  if (!Object.keys(colors).length && !rules.some(rule => rule.settings?.foreground))
    return { ...fallback }

  const base = normalizeHex(colors['editor.background'])
    ?? normalizeHex(globalRule?.settings?.background)
    ?? fallback.base

  const text = normalizeHex(colors['editor.foreground'])
    ?? normalizeHex(globalRule?.settings?.foreground)
    ?? fallback.text

  const comment = normalizeHex(colors['editorLineNumber.foreground'])
    ?? normalizeHex(colors.descriptionForeground)
    ?? normalizeHex(colors['tab.inactiveForeground'])
    ?? mix(text, base, 0.5)

  const surface = normalizeHex(colors['editor.selectionBackground'])
    ?? normalizeHex(colors['editor.inactiveSelectionBackground'])
    ?? normalizeHex(colors['list.activeSelectionBackground'])
    ?? normalizeHex(colors['editorWidget.background'])
    ?? mix(text, base, 0.2)

  const accents = pickAccents(colors, rules, fallback)
  const overlay = comment

  return {
    rosewater: accents.pink,
    flamingo: accents.pink,
    pink: accents.pink,
    mauve: accents.purple,
    red: accents.red,
    maroon: accents.red,
    peach: accents.orange,
    yellow: accents.yellow,
    green: accents.green,
    teal: accents.blue,
    sky: accents.blue,
    sapphire: accents.blue,
    blue: accents.blue,
    lavender: accents.blue,
    text,
    subtext1: text,
    subtext0: text,
    overlay2: overlay,
    overlay1: overlay,
    overlay0: overlay,
    surface2: surface,
    surface1: surface,
    surface0: surface,
    base,
    mantle: base,
    crust: base,
  }
}

/**
 * Choose the theme color closest in hue to each accent
 * @param colors theme colors
 * @param rules theme token rules
 * @param fallback palette used when no theme color is close enough
 * @returns color for each accent
 */
function pickAccents(
  colors: Record<string, string>,
  rules: RawTokenColor[],
  fallback: Record<ColorName, string>,
) {
  const candidates = accentCandidates(colors, rules)
  const used = new Set<string>()
  const accents = {} as Record<AccentName, string>

  for (const name of ACCENT_ORDER) {
    let best: { color: string, distance: number } | undefined

    for (const candidate of candidates) {
      if (used.has(candidate.color))
        continue

      const distance = hueDistance(TARGET_HUES[name], candidate.h)
      if (!best || distance < best.distance)
        best = { color: candidate.color, distance }
    }

    if (best && best.distance <= MAX_HUE_DISTANCE) {
      accents[name] = best.color
      used.add(best.color)
    }
    else {
      accents[name] = fallback[FALLBACK_NAMES[name]]
    }
  }

  return accents
}

/**
 * Collect the colorful colors defined by a theme
 * @param colors theme colors
 * @param rules theme token rules
 * @returns colors with their hue
 */
function accentCandidates(colors: Record<string, string>, rules: RawTokenColor[]) {
  const values = new Set<string>()

  for (const rule of rules) {
    if (!rule.scope)
      continue

    const color = normalizeHex(rule.settings?.foreground)
    if (color)
      values.add(color)
  }

  for (const id of ACCENT_COLOR_IDS) {
    const color = normalizeHex(colors[id])
    if (color)
      values.add(color)
  }

  return [...values]
    .map(color => ({ color, ...toHsl(color) }))
    .filter(({ s, l }) => s >= 0.25 && l >= 0.15 && l <= 0.92)
}

/**
 * Distance between two hues, in degrees
 */
function hueDistance(a: number, b: number) {
  const difference = Math.abs(a - b) % 360
  return difference > 180 ? 360 - difference : difference
}

/**
 * Convert a `#RRGGBB` color to HSL
 */
function toHsl(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min

  let h = 0
  if (delta) {
    if (max === r)
      h = ((g - b) / delta) % 6
    else if (max === g)
      h = (b - r) / delta + 2
    else
      h = (r - g) / delta + 4

    h *= 60
    if (h < 0)
      h += 360
  }

  const l = (max + min) / 2
  const s = delta ? delta / (1 - Math.abs(2 * l - 1)) : 0

  return { h, s, l }
}

/**
 * Normalize a theme color into `#RRGGBB`, dropping alpha
 * @param value raw color from the theme
 * @returns normalized color, if valid
 */
function normalizeHex(value?: string) {
  if (!value)
    return

  const match = /^#([\da-f]{3,8})$/i.exec(value.trim())
  if (!match)
    return

  let digits = match[1]
  if (digits.length === 3 || digits.length === 4)
    digits = digits.split('').map(char => char + char).join('')
  if (digits.length === 8)
    digits = digits.slice(0, 6)
  if (digits.length !== 6)
    return

  return `#${digits.toUpperCase()}`
}

/**
 * Mix two colors
 * @param from base color
 * @param to color to mix in
 * @param weight amount of `to`, from 0 to 1
 * @returns mixed color
 */
function mix(from: string, to: string, weight: number) {
  const channels = (hex: string) => [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16))
  const a = channels(from)
  const b = channels(to)

  return `#${a
    .map((value, i) => Math.round(value + (b[i] - value) * weight))
    .map(value => value.toString(16).padStart(2, '0'))
    .join('')}`.toUpperCase()
}

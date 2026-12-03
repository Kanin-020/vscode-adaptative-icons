import type { ColorName } from '~/types/colorName'
import type { RawTheme } from '~/utils/themePalette'
import { ColorThemeKind, extensions, Uri, window, workspace } from 'vscode'
import { parseJsonc } from '~/utils/jsonc'
import { palettes } from '~/utils/palettes'
import { derivePalette } from '~/utils/themePalette'

interface ThemeContribution {
  id?: string
  label?: string
  path?: string | { path?: string }
}

/**
 * Get the palette of the active color theme
 * Falls back to the static dark/light palette when the theme cannot be resolved
 * @returns palette matching the active theme
 */
export async function getActivePalette(): Promise<Record<ColorName, string>> {
  const fallback = isLight(window.activeColorTheme.kind)
    ? palettes.light
    : palettes.dark

  try {
    const theme = await readActiveTheme()
    return theme ? derivePalette(theme, fallback) : fallback
  }
  catch {
    return fallback
  }
}

/**
 * Read the theme selected in `workbench.colorTheme`
 * @returns resolved theme, if it can be found
 */
async function readActiveTheme(): Promise<RawTheme | undefined> {
  const settingsId = getActiveThemeId()
  if (!settingsId)
    return

  const target = settingsId.toLowerCase()

  for (const extension of extensions.all) {
    for (const theme of contributionsOf(extension.packageJSON)) {
      const ids = [theme.id, theme.label]
        .filter((id): id is string => typeof id === 'string')
        .map(id => id.toLowerCase())

      if (!ids.includes(target))
        continue

      const path = typeof theme.path === 'string' ? theme.path : theme.path?.path
      if (!path)
        continue

      const raw = await readThemeFile(Uri.joinPath(extension.extensionUri, path))
      return applyCustomizations(raw, settingsId)
    }
  }
}

/**
 * Resolve the id of the theme currently applied by the workbench
 * @returns theme id/label, if any
 */
function getActiveThemeId() {
  const workbench = workspace.getConfiguration('workbench')

  if (workspace.getConfiguration('window').get<boolean>('autoDetectColorScheme')) {
    const preferred = workbench.get<string>(preferredThemeKey(window.activeColorTheme.kind))
    if (preferred)
      return preferred
  }

  return workbench.get<string>('colorTheme')
}

/**
 * Setting holding the preferred theme for a color theme kind
 */
function preferredThemeKey(kind: ColorThemeKind) {
  switch (kind) {
    case ColorThemeKind.Light: return 'preferredLightColorTheme'
    case ColorThemeKind.HighContrast: return 'preferredHighContrastColorTheme'
    case ColorThemeKind.HighContrastLight: return 'preferredHighContrastLightColorTheme'
    default: return 'preferredDarkColorTheme'
  }
}

/**
 * Read a theme file, resolving its `include` chain
 * @param uri theme file location
 * @param visited already read files, to avoid circular includes
 * @returns merged theme
 */
async function readThemeFile(uri: Uri, visited = new Set<string>()): Promise<RawTheme> {
  const key = uri.toString()
  if (visited.has(key))
    return {}
  visited.add(key)

  let theme: RawTheme
  try {
    theme = parseJsonc<RawTheme>((await workspace.fs.readFile(uri)).toString())
  }
  catch {
    return {}
  }

  const included = typeof theme.include === 'string'
    ? await readThemeFile(Uri.joinPath(uri, '..', theme.include), visited)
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
 * Apply `workbench.colorCustomizations` on top of a theme
 * @param theme resolved theme
 * @param settingsId active theme id/label
 * @returns theme with custom colors
 */
function applyCustomizations(theme: RawTheme, settingsId: string): RawTheme {
  const customizations = workspace
    .getConfiguration('workbench')
    .get<Record<string, unknown>>('colorCustomizations') ?? {}

  const colors = { ...theme.colors }

  for (const [key, value] of Object.entries(customizations)) {
    if (typeof value === 'string') {
      colors[key] = value
      continue
    }

    if (value && typeof value === 'object' && isThemeScope(key, settingsId))
      Object.assign(colors, value)
  }

  return { ...theme, colors }
}

/**
 * Check whether a customization key applies to the given theme, e.g. `[Monokai]`
 */
function isThemeScope(key: string, settingsId: string) {
  const match = /^\[(.+)\]$/.exec(key)
  if (!match)
    return false

  const scope = match[1]
  return scope === settingsId || (scope.endsWith('*') && settingsId.startsWith(scope.slice(0, -1)))
}

// Normalize the `themes` contributions of an extension manifest
function contributionsOf(packageJson: { contributes?: { themes?: unknown } }): ThemeContribution[] {
  const themes = packageJson?.contributes?.themes

  if (Array.isArray(themes))
    return themes as ThemeContribution[]

  if (themes && typeof themes === 'object') {
    return Object.entries(themes).map(([path, theme]) => ({
      path,
      ...theme as Omit<ThemeContribution, 'path'>,
    }))
  }

  return []
}

/**
 * Check whether a theme kind uses light icons
 */
function isLight(kind: ColorThemeKind) {
  return kind === ColorThemeKind.Light || kind === ColorThemeKind.HighContrastLight
}

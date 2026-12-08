import type { ExtensionContext } from 'vscode'
import type { ColorName } from '~/types/colorName'
import { Uri, window, workspace } from 'vscode'
import { getActivePalette } from '~/hooks/activeTheme'
import { getConfig } from '~/hooks/configuration'
import { getIconDefinitions } from '~/hooks/iconDefinitions'
import { readFile, writeFile, writeJsonFile } from '~/hooks/interactions'
import { getThemePaths, getUnflavoredPath } from '~/hooks/paths'
import { compileIcon, hashedSvgPath, iconHash, lightSvgPath } from '~/utils/icons'
import { compileTheme } from '~/utils/themes'

/**
 * Compiled icon used to check whether a palette was fully generated
 */
const SENTINEL_ICON = '_file.svg'

/**
 * Check whether the compiled icons for a palette hash already exist
 * @param context current extension context
 * @param hash palette hash to look for
 * @returns whether the compiled icons are present
 */
export async function hasCompiledIcons(context: ExtensionContext, hash: string) {
  const { icons } = getThemePaths(context)
  return workspace.fs
    .stat(Uri.joinPath(icons, hashedSvgPath(SENTINEL_ICON, hash)))
    .then(() => true, () => false)
}

/**
 * Compile every unflavored icon into the compiled icons folder
 * New icons are written next to the previous ones, so `theme.json` never
 * points to missing files while they are being generated
 * @param context current extension context
 * @param hash palette hash appended to icon paths
 * @param colors palette to compile icons with
 * @param monochrome only use Text color
 */
async function compileIcons(
  context: ExtensionContext,
  hash: string,
  colors: Record<ColorName, string>,
  monochrome: boolean,
) {
  const unflavored = getUnflavoredPath(context)
  const { icons } = getThemePaths(context)
  const unflavoredIcons = await workspace.fs.readDirectory(unflavored)

  await workspace.fs.createDirectory(icons)

  try {
    await Promise.all(unflavoredIcons.map(async ([i]) => {
      const icon = compileIcon(await readFile(Uri.joinPath(unflavored, i)), colors, { monochrome })
      await writeFile(Uri.joinPath(icons, hashedSvgPath(i, hash)), icon)
      await writeFile(Uri.joinPath(icons, hashedSvgPath(lightSvgPath(i), hash)), icon)
    }))
  }
  catch (e) {
    window.showErrorMessage(`Failed to save re-compiled icons: \n${(e as Error).message}`)
    throw e
  }
}

/**
 * Delete compiled icons that no longer belong to the current palette
 * Called once `theme.json` already points to the new ones
 * @param context current extension context
 * @param hash current palette hash
 */
async function removeStaleIcons(context: ExtensionContext, hash: string) {
  const { icons } = getThemePaths(context)

  try {
    const entries = await workspace.fs.readDirectory(icons)
    await Promise.all(entries
      .filter(([i]) => !i.endsWith(`${hash}.svg`))
      .map(([i]) => workspace.fs.delete(Uri.joinPath(icons, i), { recursive: true, useTrash: false })))
  }
  catch {
    // stale icons are harmless, the current ones are already compiled
  }
}

/**
 * Update theme and icons according to configuration
 * @param context current extension context
 * @param icons should icon files be regenerated
 * @param palette palette to compile icons with, defaults to the active theme palette
 * @returns hash of the generated icon paths
 */
export async function updateThemes(
  context: ExtensionContext,
  icons = false,
  palette?: Record<ColorName, string>,
) {
  const iconDefinitions = await getIconDefinitions(context)
  const paths = getThemePaths(context)
  const config = getConfig()
  const colors = palette ?? await getActivePalette()
  const hash = iconHash(config, colors)

  // `theme.json` references hashed paths, so the icons must exist before writing it
  if (icons || !await hasCompiledIcons(context, hash))
    await compileIcons(context, hash, colors, config.monochrome ?? false)

  // add hashed paths to iconDefs
  for (const i in iconDefinitions)
    iconDefinitions[i].iconPath = hashedSvgPath(iconDefinitions[i].iconPath, hash)

  // create and write `theme.json`
  const theme = compileTheme(config, iconDefinitions)
  try {
    await writeJsonFile(paths.theme, theme)
  }
  catch (e) {
    window.showErrorMessage(`Failed to save re-compiled theme: \n${(e as Error).message}`)
    throw e
  }

  // only remove the previous icons once the theme points to the new ones
  await removeStaleIcons(context, hash)

  return hash
}

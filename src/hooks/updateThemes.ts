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

  if (icons) {
    const unflavored = getUnflavoredPath(context)
    const unflavoredIcons = await workspace.fs.readDirectory(unflavored)

    // delete compiled icons
    await workspace.fs.delete(paths.icons, { recursive: true })
    // recreate compiled icon folder
    await workspace.fs.createDirectory(paths.icons)

    // recreate compiled icons with hashed paths
    try {
      await Promise.all(unflavoredIcons.map(async ([i]) => {
        const icon = await readFile(Uri.joinPath(unflavored, i))
        await writeFile(
          Uri.joinPath(paths.icons, hashedSvgPath(i, hash)),
          compileIcon(icon, colors, { monochrome: config.monochrome }),
        )
        await writeFile(
          Uri.joinPath(paths.icons, hashedSvgPath(lightSvgPath(i), hash)),
          compileIcon(icon, colors, { monochrome: config.monochrome }),
        )
      }))
    }
    catch (e) {
      window.showErrorMessage(`Failed to save re-compiled icons: \n${(e as Error).message}`)
      throw e
    }
  }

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

  return hash
}

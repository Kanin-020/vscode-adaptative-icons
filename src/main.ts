import type { ExtensionContext } from 'vscode'
import type { ColorName } from '~/types/colorName'
import { commands, window, workspace } from 'vscode'
import { COMMANDS, CONFIG_KEYS, CONFIG_ROOT, PALETTE_HASH_KEY } from '~/constants'
import { getActivePalette } from '~/hooks/activeTheme'
import { getConfig, isDefaultConfig, resetConfig } from '~/hooks/configuration'
import { isFreshInstall, promptToReload } from '~/hooks/interactions'
import { updateThemes } from '~/hooks/updateThemes'
import { iconHash } from '~/utils/icons'

let syncing: Promise<void> | undefined
let resync = false

/**
 * Signature stored in global state, including the extension version
 * so icons are regenerated after an update
 */
function signature(context: ExtensionContext, hash: string) {
  return `${context.extension.packageJSON.version}:${hash}`
}

/**
 * Regenerate theme and icons, storing their signature when successful
 * @param context current extension context
 * @param icons should icon files be regenerated
 * @param palette palette to compile icons with
 * @returns whether the regeneration succeeded
 */
async function regenerate(
  context: ExtensionContext,
  icons: boolean,
  palette?: Record<ColorName, string>,
) {
  try {
    const hash = await updateThemes(context, icons, palette)
    await context.globalState.update(PALETTE_HASH_KEY, signature(context, hash))
    return true
  }
  catch {
    return false
  }
}

/**
 * Recompile icons while the active color theme keeps changing
 * @param context current extension context
 */
async function syncLoop(context: ExtensionContext) {
  while (true) {
    resync = false

    const palette = await getActivePalette()

    if (context.globalState.get(PALETTE_HASH_KEY) === signature(context, iconHash(getConfig(), palette))) {
      if (!resync)
        return
      continue
    }

    if (!await regenerate(context, true, palette))
      return

    if (!resync)
      return
  }
}

/**
 * Recompile icons when the active color theme no longer matches the generated ones
 * A change received while compiling sets `resync`, so the last theme always wins
 * @param context current extension context
 */
function syncWithTheme(context: ExtensionContext) {
  if (syncing) {
    resync = true
    return syncing
  }

  syncing = syncLoop(context).finally(() => {
    syncing = undefined

    if (resync)
      void syncWithTheme(context)
  })

  return syncing
}

/**
 * Desktop extension entrypoint
 * @see https://code.visualstudio.com/api/get-started/extension-anatomy#extension-entry-file
 */
export async function activate(context: ExtensionContext) {
  if (await isFreshInstall(context) && !isDefaultConfig()) {
    if (await regenerate(context, true))
      await promptToReload()
  }
  else {
    await syncWithTheme(context)
  }

  context.subscriptions.push(
    window.onDidChangeActiveColorTheme(async () => {
      // `_watch` makes VS Code reload `theme.json` on its own
      await syncWithTheme(context)
    }),
    workspace.onDidChangeConfiguration(async (event) => {
      if (event.affectsConfiguration(CONFIG_ROOT)) {
        const icons = event.affectsConfiguration(`${CONFIG_ROOT}.${CONFIG_KEYS.Monochrome}`)
        if (await regenerate(context, icons))
          await promptToReload()
      }
      else if (
        event.affectsConfiguration('workbench.colorCustomizations')
        || event.affectsConfiguration('editor.tokenColorCustomizations')
      ) {
        await syncWithTheme(context)
      }
    }),
    commands.registerCommand(`${CONFIG_ROOT}.${COMMANDS.Reset}`, async () => {
      await resetConfig()
      if (await regenerate(context, true))
        await promptToReload()
    }),
  )
}

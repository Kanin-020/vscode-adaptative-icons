import type { ExtensionContext } from 'vscode'
import type { ColorName } from '~/types/colorName'
import { commands, ProgressLocation, window, workspace } from 'vscode'
import { COMMANDS, CONFIG_KEYS, CONFIG_ROOT, PALETTE_HASH_KEY } from '~/constants'
import { getActivePalette } from '~/hooks/activeTheme'
import { getConfig, isDefaultConfig, resetConfig } from '~/hooks/configuration'
import { isFreshInstall, promptToReload } from '~/hooks/interactions'
import { hasCompiledIcons, updateThemes } from '~/hooks/updateThemes'
import { iconHash } from '~/utils/icons'

let syncing: Promise<void> | undefined
let resync = false
let regenerating: Promise<unknown> = Promise.resolve()

/**
 * Settings selecting the active color theme
 * The theme picker applies the theme (and fires `onDidChangeActiveColorTheme`)
 * before writing `workbench.colorTheme`, so listening to these settings is the
 * only reliable way to read the palette of the new theme
 */
const THEME_SETTINGS = [
  'workbench.colorTheme',
  'workbench.preferredDarkColorTheme',
  'workbench.preferredLightColorTheme',
  'workbench.preferredHighContrastColorTheme',
  'workbench.preferredHighContrastLightColorTheme',
  'window.autoDetectColorScheme',
] as const

/**
 * Run regenerations one at a time so they never delete or overwrite each other's icons
 * @param task regeneration to run
 */
function queue<T>(task: () => Promise<T>) {
  const run = regenerating.then(task, task)
  regenerating = run.then(() => undefined, () => undefined)
  return run
}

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
 * @param notify show the user that icons are being generated
 * @returns whether the regeneration succeeded
 */
async function regenerate(
  context: ExtensionContext,
  icons: boolean,
  palette?: Record<ColorName, string>,
  notify = false,
) {
  return queue(async () => {
    try {
      const compile = () => updateThemes(context, icons, palette)
      const hash = notify
        ? await window.withProgress(
            {
              location: ProgressLocation.Notification,
              title: 'Adaptative Icons: Generating icons for the current theme…',
            },
            compile,
          )
        : await compile()

      await context.globalState.update(PALETTE_HASH_KEY, signature(context, hash))
      return true
    }
    catch {
      return false
    }
  })
}

/**
 * Recompile icons while the active color theme keeps changing
 * @param context current extension context
 * @param notify show the user that icons are being generated
 */
async function syncLoop(context: ExtensionContext, notify = false) {
  while (true) {
    resync = false

    const palette = await getActivePalette()
    const hash = iconHash(getConfig(), palette)

    if (
      context.globalState.get(PALETTE_HASH_KEY) === signature(context, hash)
      && await hasCompiledIcons(context, hash)
    ) {
      if (!resync)
        return
      continue
    }

    if (!await regenerate(context, true, palette, notify))
      return

    if (!resync)
      return
  }
}

/**
 * Recompile icons when the active color theme no longer matches the generated ones
 * A change received while compiling sets `resync`, so the last theme always wins
 * @param context current extension context
 * @param notify show the user that icons are being generated
 */
function syncWithTheme(context: ExtensionContext, notify = false) {
  if (syncing) {
    resync = true
    return syncing
  }

  syncing = syncLoop(context, notify).finally(() => {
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
    if (await regenerate(context, true, undefined, true))
      await promptToReload()
  }
  else {
    await syncWithTheme(context, true)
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
        || THEME_SETTINGS.some(key => event.affectsConfiguration(key))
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

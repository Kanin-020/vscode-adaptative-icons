import type { FileAssociations, IconDefinitions, ThemeConfig, VscTheme } from '~/types'
import { defu } from 'defu'
import { LIGHT_SUFFIX } from '~/constants'
import { defaultConfig } from '~/defaults'

/**
 * Generates a VSC theme from defaults + overrides & icon definitions
 * @param overrides parsed user configuration
 * @param iconDefinitions icon/svg associations
 * @returns VSC-valid icon theme as JSON object
 */
export function compileTheme(overrides: Partial<ThemeConfig>, iconDefinitions: IconDefinitions): VscTheme {
  const {
    associations,
    hidesExplorerArrows,
    specificFolders,
  } = defu(overrides, defaultConfig)

  const folderNames = specificFolders ? associations.folderNames : {}

  const theme: FileAssociations = {
    file: '_file',
    folder: '_folder',
    folderExpanded: '_folder_open',
    rootFolder: '_root',
    rootFolderExpanded: '_root_open',

    languageIds: associations.languageIds,
    fileExtensions: associations.fileExtensions,
    fileNames: associations.fileNames,

    folderNames,
    folderNamesExpanded: specificFolders ? expanded(folderNames) : {},
  }

  return {
    hidesExplorerArrows,
    ...theme,
    light: lightVariant(theme),
    iconDefinitions,
  }
}

/**
 * Appends `_open` to values of given object
 * @param obj values as `folder_<basename>`
 * @returns values as `folder_<basename>_open`
 */
function expanded(obj: Record<string, string>) {
  return Object.entries(obj).reduce((a, [f, i]) => ({ ...a, [f]: `${i}_open` }), {})
}

/**
 * Points every association to its light (Alucard) counterpart
 * @param theme dark associations
 * @returns associations referencing `<icon>_light` definitions
 */
function lightVariant(theme: FileAssociations): FileAssociations {
  const light = (icon: string) => `${icon}${LIGHT_SUFFIX}`
  const lightMap = (icons: Record<string, string>) =>
    Object.fromEntries(Object.entries(icons).map(([key, icon]) => [key, light(icon)]))

  return {
    file: light(theme.file),
    folder: light(theme.folder),
    folderExpanded: light(theme.folderExpanded),
    rootFolder: light(theme.rootFolder),
    rootFolderExpanded: light(theme.rootFolderExpanded),

    languageIds: lightMap(theme.languageIds),
    fileExtensions: lightMap(theme.fileExtensions),
    fileNames: lightMap(theme.fileNames),

    folderNames: lightMap(theme.folderNames),
    folderNamesExpanded: lightMap(theme.folderNamesExpanded),
  }
}

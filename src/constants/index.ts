export const CONFIG_ROOT = 'adaptative-icons' as const

/**
 * Suffix identifying light icon files and definitions
 */
export const LIGHT_SUFFIX = '_light' as const

/**
 * Global state key storing the palette hash of the compiled icons
 */
export const PALETTE_HASH_KEY = 'paletteHash' as const

export enum CONFIG_KEYS {
  HidesExplorerArrows = 'hidesExplorerArrows',
  SpecificFolders = 'specificFolders',
  Monochrome = 'monochrome',
  AssociationsLanguages = 'associations.languages',
  AssociationsExtensions = 'associations.extensions',
  AssociationsFiles = 'associations.files',
  AssociationsFolders = 'associations.folders',
}

export enum COMMANDS {
  Reset = 'reset',
}

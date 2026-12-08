import { Buffer } from 'node:buffer'

/**
 * Minimal in-memory VS Code API used by the extension tests
 */

export class Uri {
  private constructor(readonly path: string) {}

  static file(path: string) {
    return new Uri(path)
  }

  static joinPath(base: Uri, ...segments: string[]) {
    const path = segments.reduce(
      (result, segment) => `${result.replace(/\/+$/, '')}/${segment.replace(/^\/+/, '')}`,
      base.path,
    )

    return new Uri(path)
  }

  toString() {
    return `file://${this.path}`
  }
}

export const files = new Map<string, Buffer>()
export const operations: string[] = []
export const errors: string[] = []
export const config = new Map<string, unknown>()

const defaults: Record<string, unknown> = {
  'adaptative-icons.hidesExplorerArrows': false,
  'adaptative-icons.specificFolders': true,
  'adaptative-icons.monochrome': false,
  'adaptative-icons.associations.languages': {},
  'adaptative-icons.associations.extensions': {},
  'adaptative-icons.associations.files': {},
  'adaptative-icons.associations.folders': {},
}

/**
 * Clear every file, operation and configuration override between tests
 */
export function resetVscodeMock() {
  files.clear()
  operations.length = 0
  errors.length = 0
  config.clear()
}

export const workspace = {
  fs: {
    async readFile(uri: Uri) {
      const content = files.get(uri.path)
      if (!content)
        throw new Error(`File not found: ${uri.path}`)

      return content
    },

    async writeFile(uri: Uri, content: Uint8Array) {
      files.set(uri.path, Buffer.from(content))
      operations.push(`write ${uri.path}`)
    },

    async createDirectory() {},

    async readDirectory(uri: Uri) {
      const prefix = `${uri.path.replace(/\/+$/, '')}/`

      return [...files.keys()]
        .filter(path => path.startsWith(prefix) && !path.slice(prefix.length).includes('/'))
        .map(path => [path.slice(prefix.length), 1] as [string, number])
    },

    async stat(uri: Uri) {
      const content = files.get(uri.path)
      if (!content)
        throw new Error(`File not found: ${uri.path}`)

      return { type: 1, ctime: 0, mtime: 0, size: content.length }
    },

    async delete(uri: Uri, options?: { recursive?: boolean }) {
      operations.push(`delete ${uri.path}`)

      if (files.delete(uri.path))
        return

      if (options?.recursive) {
        const prefix = `${uri.path.replace(/\/+$/, '')}/`
        for (const path of files.keys()) {
          if (path.startsWith(prefix))
            files.delete(path)
        }
      }
    },
  },

  getConfiguration(section = '') {
    return {
      get<T>(key: string, fallback?: T): T {
        const id = `${section}.${key}`
        const value = config.has(id) ? config.get(id) : defaults[id]
        return (value === undefined ? fallback : value) as T
      },
    }
  },
}

export const window = {
  activeColorTheme: { kind: 2 },
  showErrorMessage(message: string) {
    errors.push(message)
    return Promise.resolve(undefined)
  },
  showInformationMessage() {
    return Promise.resolve(undefined)
  },
}

export const commands = {
  executeCommand() {
    return Promise.resolve(undefined)
  },
}

export const extensions = { all: [] as unknown[] }

export const ConfigurationTarget = {
  Global: 1,
  Workspace: 2,
  WorkspaceFolder: 3,
}

export const ColorThemeKind = {
  Light: 1,
  Dark: 2,
  HighContrast: 3,
  HighContrastLight: 4,
}

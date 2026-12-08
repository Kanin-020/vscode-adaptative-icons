import type { ExtensionContext } from 'vscode'
import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { beforeEach, describe, it } from 'node:test'
import { Uri } from 'vscode'
import { hasCompiledIcons, updateThemes } from '~/hooks/updateThemes'
import { compileIcon, paletteHash } from '~/utils/icons'
import { palettes } from '~/utils/palettes'
import { config, errors, files, operations, resetVscodeMock } from './mocks/vscode'

const ROOT = '/extension'
const THEME = `${ROOT}/dist/theme.json`
const UNFLAVORED = `${ROOT}/dist/unflavored`

const FILE_ICON = '<svg><path fill="var(--vscode-ctp-red)"/></svg>'
const FOLDER_ICON = '<svg><path fill="var(--vscode-ctp-blue)"/></svg>'

const context = { extensionUri: Uri.file(ROOT) } as unknown as ExtensionContext

/**
 * Seed the extension files read by `updateThemes`
 * Includes unhashed icons, as shipped in the VSIX
 */
function seed() {
  files.set(`${ROOT}/dist/iconDefinitions.json`, Buffer.from(JSON.stringify({
    _file: { iconPath: './icons/_file.svg' },
    _file_light: { iconPath: './icons/_file_light.svg' },
    _folder: { iconPath: './icons/_folder.svg' },
    _folder_light: { iconPath: './icons/_folder_light.svg' },
  })))
  files.set(`${UNFLAVORED}/_file.svg`, Buffer.from(FILE_ICON))
  files.set(`${UNFLAVORED}/_folder.svg`, Buffer.from(FOLDER_ICON))
  files.set(`${ROOT}/dist/icons/_file.svg`, Buffer.from('shipped icon'))
  files.set(`${ROOT}/dist/icons/_file_light.svg`, Buffer.from('shipped light icon'))
}

/**
 * Read a file from the in-memory filesystem
 */
function read(path: string) {
  return files.get(path)?.toString() ?? ''
}

/**
 * Icon write operations, in order
 */
function iconWrites() {
  return operations
    .map((operation, index) => ({ operation, index }))
    .filter(({ operation }) => operation.startsWith(`write ${ROOT}/dist/icons/`))
}

/**
 * Icon delete operations, in order
 */
function iconDeletes() {
  return operations
    .map((operation, index) => ({ operation, index }))
    .filter(({ operation }) => operation.startsWith(`delete ${ROOT}/dist/icons/`))
}

beforeEach(() => {
  resetVscodeMock()
  seed()
})

describe('updateThemes', () => {
  it('generates hashed icons and writes theme.json only when they exist', async () => {
    const hash = paletteHash(palettes.dark)
    const dark = `${ROOT}/dist/icons/_file${hash}.svg`
    const light = `${ROOT}/dist/icons/_file_light${hash}.svg`

    await updateThemes(context, true, palettes.dark)

    const expected = compileIcon(FILE_ICON, palettes.dark, { monochrome: false })
    assert.equal(read(dark), expected)
    assert.equal(read(light), expected)
    assert.equal(files.has(`${ROOT}/dist/icons/_folder${hash}.svg`), true)

    const theme = JSON.parse(read(THEME))
    assert.equal(theme.iconDefinitions._file.iconPath, `./icons/_file${hash}.svg`)
    assert.equal(theme.iconDefinitions._file_light.iconPath, `./icons/_file_light${hash}.svg`)

    assert.deepEqual(errors, [])
  })

  it('writes the icons before theme.json and removes the previous ones after it', async () => {
    await updateThemes(context, true, palettes.dark)

    const themeIndex = operations.indexOf(`write ${THEME}`)
    const writes = iconWrites()
    const deletes = iconDeletes()

    assert.ok(themeIndex > -1)
    assert.ok(writes.length > 0)
    assert.ok(writes.every(({ index }) => index < themeIndex))
    assert.ok(deletes.length > 0)
    assert.ok(deletes.every(({ index }) => index > themeIndex))

    // the icons shipped without a hash are no longer referenced
    assert.equal(files.has(`${ROOT}/dist/icons/_file.svg`), false)
    assert.equal(files.has(`${ROOT}/dist/icons/_file_light.svg`), false)
  })

  it('generates missing icons even when only the theme needs an update', async () => {
    const palette = { ...palettes.dark, red: '#010203' }
    const hash = paletteHash(palette)

    await updateThemes(context, false, palette)

    assert.equal(files.has(`${ROOT}/dist/icons/_file${hash}.svg`), true)
    assert.equal(files.has(`${ROOT}/dist/icons/_file_light${hash}.svg`), true)

    const theme = JSON.parse(read(THEME))
    assert.equal(theme.iconDefinitions._file.iconPath, `./icons/_file${hash}.svg`)
    assert.deepEqual(errors, [])
  })

  it('does not recompile icons that already exist for the palette', async () => {
    const hash = paletteHash(palettes.dark)
    await updateThemes(context, true, palettes.dark)

    assert.equal(await hasCompiledIcons(context, hash), true)

    operations.length = 0
    await updateThemes(context, false, palettes.dark)

    assert.equal(iconWrites().length, 0)
    assert.equal(files.has(`${ROOT}/dist/icons/_file${hash}.svg`), true)
  })

  it('uses the monochrome option in the icon name and content', async () => {
    config.set('adaptative-icons.monochrome', true)

    const hash = `${paletteHash(palettes.dark)}m`
    await updateThemes(context, true, palettes.dark)

    assert.equal(
      read(`${ROOT}/dist/icons/_file${hash}.svg`),
      `<svg><path fill="${palettes.dark.text}"/></svg>`,
    )

    const theme = JSON.parse(read(THEME))
    assert.equal(theme.iconDefinitions._file.iconPath, `./icons/_file${hash}.svg`)
  })

  it('reports whether icons exist for a palette hash', async () => {
    const hash = paletteHash(palettes.dark)

    assert.equal(await hasCompiledIcons(context, hash), false)

    await updateThemes(context, true, palettes.dark)

    assert.equal(await hasCompiledIcons(context, hash), true)
    assert.equal(await hasCompiledIcons(context, 'missing'), false)
  })
})

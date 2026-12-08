import type { ColorName } from '~/types/colorName'
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { compileIcon, hashedSvgPath, iconHash, lightSvgPath, paletteHash } from '~/utils/icons'
import { palettes } from '~/utils/palettes'

const colors: Record<ColorName, string> = { ...palettes.dark }

/**
 * Build a palette with some colors replaced
 */
function paletteWith(overrides: Partial<Record<ColorName, string>>) {
  return { ...colors, ...overrides }
}

const SVG = [
  '<svg>',
  '<path fill="var(--vscode-ctp-red)"/>',
  '<path fill="var(--vscode-ctp-mauve)"/>',
  '<path fill="var(--vscode-ctp-text)"/>',
  '<path fill="var(--vscode-editor-foreground)"/>',
  '</svg>',
].join('')

describe('compileIcon', () => {
  it('replaces every catppuccin variable with its palette color', () => {
    assert.equal(
      compileIcon(SVG, colors, {}),
      SVG
        .replaceAll('var(--vscode-ctp-red)', colors.red)
        .replaceAll('var(--vscode-ctp-mauve)', colors.mauve)
        .replaceAll('var(--vscode-ctp-text)', colors.text),
    )
  })

  it('leaves variables that are not part of the palette untouched', () => {
    const icon = compileIcon('<path fill="var(--vscode-editor-foreground)"/>', colors, {})
    assert.equal(icon, '<path fill="var(--vscode-editor-foreground)"/>')
  })

  it('uses the Text color for every variable in monochrome mode', () => {
    const palette = paletteWith({ text: '#123456' })
    const icon = compileIcon(SVG, palette, { monochrome: true })

    assert.equal(icon.includes('var(--vscode-ctp-'), false)
    assert.equal(icon.match(/#123456/g)?.length, 3)
  })

  it('is not monochrome unless the option is enabled', () => {
    assert.equal(compileIcon(SVG, colors, {}), compileIcon(SVG, colors, { monochrome: false }))
    assert.notEqual(compileIcon(SVG, colors, {}), compileIcon(SVG, colors, { monochrome: true }))
  })
})

describe('paletteHash', () => {
  it('is stable for the same palette', () => {
    assert.equal(paletteHash(colors), paletteHash({ ...colors }))
  })

  it('changes when a palette color changes', () => {
    assert.notEqual(paletteHash(colors), paletteHash(paletteWith({ red: '#000000' })))
  })

  it('returns a non-empty base36 string', () => {
    const hash = paletteHash(colors)

    assert.match(hash, /^[0-9a-z]+$/)
    assert.ok(hash.length > 0)
  })
})

describe('iconHash', () => {
  it('appends a monochrome marker only when enabled', () => {
    const hash = paletteHash(colors)

    assert.equal(iconHash({}, colors), hash)
    assert.equal(iconHash({ monochrome: false }, colors), hash)
    assert.equal(iconHash({ monochrome: undefined }, colors), hash)
    assert.equal(iconHash({ monochrome: true }, colors), `${hash}m`)
  })

  it('changes when the palette changes', () => {
    assert.notEqual(iconHash({}, colors), iconHash({}, paletteWith({ green: '#000000' })))
  })
})

describe('icon paths', () => {
  it('adds the hash before the svg extension', () => {
    assert.equal(hashedSvgPath('_file.svg', 'abc123'), '_fileabc123.svg')
    assert.equal(hashedSvgPath('./icons/_file.svg', 'abc123'), './icons/_fileabc123.svg')
  })

  it('adds the light suffix before the svg extension', () => {
    assert.equal(lightSvgPath('_file.svg'), '_file_light.svg')
    assert.equal(lightSvgPath('./icons/_file.svg'), './icons/_file_light.svg')
  })

  it('can build a hashed light icon path', () => {
    assert.equal(hashedSvgPath(lightSvgPath('_file.svg'), 'abc123'), '_file_lightabc123.svg')
  })
})

import type { IconsConfig } from '~/types'
import type { ColorName } from '~/types/colorName'
import defu from 'defu'
import { LIGHT_SUFFIX } from '~/constants'
import { defaultConfig } from '~/defaults'

/**
 * Replace color variables in an unflavored icon with a palette
 * @param svg unflavored (css-variables) icon svg
 * @param colors palette to pick colors from
 * @param monochrome only use Text color
 * @returns flavored icon svg
 */
function recolor(svg: string, colors: Record<ColorName, string>, monochrome: boolean) {
  if (monochrome)
    return svg.replaceAll(/var\(--vscode-ctp-\w+\)/g, colors.text)

  return svg.replaceAll(
    /var\(--vscode-ctp-\w+\)/g,
    v => colors[v.slice(17, -1) as ColorName],
  )
}

/**
 * Resolve `monochrome` option, falling back to defaults
 */
function isMonochrome(config: Partial<IconsConfig>) {
  return defu(config, { monochrome: defaultConfig.monochrome }).monochrome
}

/**
 * Create an icon given a palette
 * @param svg unflavored (css-variables) icon svg
 * @param colors palette to color the icon with
 * @param config config to pick options from
 * @returns flavored icon svg
 */
export function compileIcon(svg: string, colors: Record<ColorName, string>, config: Partial<IconsConfig>) {
  return recolor(svg, colors, isMonochrome(config))
}

/**
 * Generate a stable hash for a palette
 * @param colors palette to hash
 * @returns short hash
 */
export function paletteHash(colors: Record<ColorName, string>) {
  const value = Object.values(colors).join('')

  let hash = 5381
  for (let i = 0; i < value.length; i++)
    hash = (hash * 33) ^ value.charCodeAt(i)

  return (hash >>> 0).toString(36)
}

/**
 * Generate hash based on options, used to bust VSC cache
 * @param config config to pick options from
 * @param colors palette the icons are compiled with
 * @returns hash
 */
export function iconHash(config: Partial<IconsConfig>, colors: Record<ColorName, string>) {
  return `${paletteHash(colors)}${isMonochrome(config) ? 'm' : ''}`
}

/**
 * Adds hash to an SVG path
 * @param svgPath path string `<basename>.svg`
 * @param hash hash to apped to path
 * @returns `<basename><hash>.svg`
 */
export function hashedSvgPath(svgPath: string, hash: string) {
  return `${svgPath.slice(0, -4)}${hash}.svg`
}

/**
 * Adds light suffix to an SVG path
 * @param svgPath path string `<basename>.svg`
 * @returns `<basename>_light.svg`
 */
export function lightSvgPath(svgPath: string) {
  return `${svgPath.slice(0, -4)}${LIGHT_SUFFIX}.svg`
}

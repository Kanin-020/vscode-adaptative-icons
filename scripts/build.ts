import { existsSync } from 'node:fs'
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { env, exit } from 'node:process'
import { setOutput } from '@actions/core'
import { createVSIX } from '@vscode/vsce'
import { consola } from 'consola'
import packageJson from 'package.json' assert { type: 'json' }
import { build } from 'tsup'
import { compileIcon, lightSvgPath } from '~/utils/icons'
import { palettes } from '~/utils/palettes'
import { compileTheme } from '~/utils/themes'

const DIST = 'dist'
const SOURCE = join('icons', 'css-variables')

try {
  consola.info('Deleting previous build...')

  // cleanup
  if (existsSync(DIST))
    await rm(DIST, { recursive: true })

  consola.success('Deleted previous build.')
}
catch (error) {
  consola.error('Failed to delete previous build: ', error)
  exit(1)
}

try {
  consola.info('Generating icon SVGs to dist...')

  const unflavoredIcons = await readdir(SOURCE)
  await mkdir(join(DIST, 'unflavored'), { recursive: true })
  await cp(SOURCE, join(DIST, 'unflavored'), { recursive: true })

  const iconsPath = join(DIST, 'icons')
  await mkdir(iconsPath, { recursive: true })
  await Promise.all(unflavoredIcons.map(async (i) => {
    const icon = await readFile(join(SOURCE, i), 'utf8')
    await writeFile(join(iconsPath, i), compileIcon(icon, palettes.dark, { monochrome: false }))
    await writeFile(join(iconsPath, lightSvgPath(i)), compileIcon(icon, palettes.light, { monochrome: false }))
  }))

  consola.success('Generated icon SVGs to dist.')
}
catch (error) {
  consola.error('Failed to generate icon SVGs: ', error)
  exit(1)
}

try {
  consola.info('Building theme and icon definitions...')

  // generate iconDefinitions.json file and save to dist
  const icons = await readdir(join(DIST, 'icons'))
  const iconDefinitions = icons.reduce((d, i) => ({
    ...d,
    [basename(i, '.svg')]: { iconPath: `./icons/${i}` },
  }), {} as Record<string, { iconPath: string }>)
  await writeFile(
    join(DIST, 'iconDefinitions.json'),
    JSON.stringify(iconDefinitions, null, 2),
  )

  // compile theme.json and write to dist
  const theme = compileTheme({}, iconDefinitions)
  await writeFile(
    join(DIST, 'theme.json'),
    JSON.stringify(theme, null, 2),
  )

  consola.success('Built theme and icon definitions.')
}
catch (error) {
  consola.error('Failed to build theme or icon definitions: ', error)
  exit(1)
}

try {
  consola.info('Building VSC extension...')

  // build extension runtime
  await build({
    entry: ['src/main.ts', 'src/browser.ts'],
    format: ['cjs'],
    external: ['vscode'],
    minify: true,
    shims: true,
  })

  // package .vsix
  const packagePath = `${packageJson.name}-${packageJson.version}.vsix`
  await createVSIX({ dependencies: false, packagePath })
  if (env.GITHUB_ACTIONS) {
    setOutput('vsixPath', packagePath)
  }

  consola.success('Built VSC extension.')
}
catch (error) {
  consola.error('Failed to build VSC extension: ', error)
  exit(1)
}

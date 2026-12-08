/**
 * Generates `demo/`, a tree with one representative file and folder per icon,
 * so every icon can be seen in the explorer.
 */

import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { exit } from 'node:process'
import { consola } from 'consola'
import { fileIcons } from '~/defaults/fileIcons'
import { folderIcons } from '~/defaults/folderIcons'

const ROOT = 'demo'
const FILES = join(ROOT, 'files')
const FOLDERS = join(ROOT, 'folders')

/** Names with a special meaning for git or ignored by this repository */
const RESERVED = new Set(['.git', '.env', 'dist', 'node_modules'])

/** Icons associated only by languageId need a representative file name */
const LANGUAGE_FILES: Record<string, string> = {
  'code-text-binary': 'sample.bin',
  'diff': 'change.diff',
  'github-actions-workflow': 'workflow.yml',
}

/**
 * Picks the file name that best represents an icon
 */
function fileNameFor(icon: string, names: string[], extensions: string[], languages: string[]) {
  const name = names.find(n => n !== '.git' && !n.includes('/'))
  if (name)
    return name

  const extension = extensions.find(e => !e.includes('/'))
  if (extension)
    return `sample.${extension.replace(/^\./, '')}`

  return LANGUAGE_FILES[languages[0] ?? ''] ?? `sample.${icon}`
}

consola.info('Generating demo tree...')

try {
  await rm(ROOT, { recursive: true, force: true })

  const taken = new Set<string>()
  await Promise.all(Object.entries(fileIcons).map(async ([icon, association]) => {
    const name = fileNameFor(
      icon,
      association.fileNames ?? [],
      association.fileExtensions ?? [],
      association.languageIds ?? [],
    )
    const unique = taken.has(name.toLowerCase()) ? `${icon}-${name}` : name
    taken.add(unique.toLowerCase())

    await mkdir(FILES, { recursive: true })
    await writeFile(join(FILES, unique), '')
  }))

  await Promise.all(Object.entries(folderIcons).map(async ([icon, association]) => {
    const name = (association.folderNames ?? []).find(n => !RESERVED.has(n)) ?? icon
    const path = join(FOLDERS, name)
    await mkdir(path, { recursive: true })
    await writeFile(join(path, '.gitkeep'), '')
  }))

  consola.success(
    `Generated ${Object.keys(fileIcons).length} files and ${Object.keys(folderIcons).length} folders in ${ROOT}.`,
  )
}
catch (error) {
  consola.error('Demo generation failed: ', error)
  exit(1)
}

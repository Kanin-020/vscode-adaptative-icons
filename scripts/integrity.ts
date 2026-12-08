/**
 * Ensure the default associations are consistent with the icon set:
 * - every association must refer to an existing icon (error)
 * - no icon may declare the same association twice (error)
 * - an association claimed by more than one icon is reported (warning)
 * - unassociated icons are reported, they are meant for custom associations (warning)
 */

import { readdir } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import { exit } from 'node:process'
import { consola } from 'consola'
import { fileIcons } from '~/defaults/fileIcons'
import { folderIcons } from '~/defaults/folderIcons'

let exitCode = 0

const ICONS = resolve(join('icons', 'css-variables'))

/** Icons referenced by `compileTheme` as fallbacks, never by association */
const FALLBACK_ICONS = ['_file', '_folder', '_folder_open', '_root', '_root_open']

const FILE_FIELDS = ['fileNames', 'fileExtensions', 'languageIds'] as const

interface Claim {
  field: string
  value: string
  icon: string
}

consola.info('Running integrity check...')

const iconNames = new Set((await readdir(ICONS)).map(i => basename(i, '.svg')))

const claims: Array<Claim> = []
const claim = (field: string, value: string, icon: string) => claims.push({ field, value, icon })

// missing icons and duplicate entries inside a single icon
for (const [name, icon] of Object.entries(fileIcons)) {
  if (!iconNames.has(name)) {
    consola.error(`Missing icon for ${name}`)
    exitCode++
  }

  for (const field of FILE_FIELDS) {
    const values = icon[field] ?? []
    const seen = new Map<string, number>()
    for (const value of values)
      seen.set(value, (seen.get(value) ?? 0) + 1)

    for (const [value, count] of seen) {
      if (count > 1) {
        consola.error(`Duplicate ${field} "${value}" in ${name}`)
        exitCode++
      }
    }

    for (const value of values)
      claim(field, value, name)
  }
}

for (const [name, icon] of Object.entries(folderIcons)) {
  if (!iconNames.has(`folder_${name}`)) {
    consola.error(`Missing folder icon for ${name}`)
    exitCode++
  }
  if (!iconNames.has(`folder_${name}_open`)) {
    consola.error(`Missing open folder icon for ${name}`)
    exitCode++
  }

  for (const value of icon.folderNames ?? [])
    claim('folderNames', value, name)
}

// associations claimed by several icons, the last icon declared wins
const grouped = new Map<string, Array<Claim>>()
for (const c of claims) {
  const key = `${c.field}\u0000${c.value}`
  grouped.set(key, [...(grouped.get(key) ?? []), c])
}

const conflicts = [...grouped.values()]
  .filter(group => new Set(group.map(c => c.icon)).size > 1)
  .sort((a, b) => a[0]!.value.localeCompare(b[0]!.value))

if (conflicts.length) {
  consola.warn(`${conflicts.length} associations claimed by more than one icon:`)
  for (const group of conflicts) {
    const { field, value } = group[0]!
    const icons = [...new Set(group.map(c => c.icon))]
    consola.log(`  ${field} "${value}": ${icons.join(', ')} (wins: ${icons.at(-1)})`)
  }
}

// icons without any association, available through custom associations only
const associated = new Set<string>(FALLBACK_ICONS)
for (const name of Object.keys(fileIcons))
  associated.add(name)
for (const name of Object.keys(folderIcons)) {
  associated.add(`folder_${name}`)
  associated.add(`folder_${name}_open`)
}

const unassociated = [...iconNames].filter(i => !associated.has(i)).sort()
if (unassociated.length) {
  consola.warn(`${unassociated.length} unassociated icons (opt-in via adaptative-icons.associations):`)
  consola.log(`  ${unassociated.join(', ')}`)
}

if (exitCode === 0)
  consola.success('Integrity check passed.')

exit(exitCode)

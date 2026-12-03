/**
 * Ensure all default associations refer to existing icons.
 */

import { readdir } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import { exit } from 'node:process'
import { consola } from 'consola'
import { fileIcons } from '~/defaults/fileIcons'
import { folderIcons } from '~/defaults/folderIcons'

let exitCode = 0

const ICONS = resolve(join('icons', 'css-variables'))

consola.info('Running integrity check...')

const icons = await readdir(ICONS)

Object.keys(fileIcons).forEach((fi) => {
  if (!icons.some(i => basename(i, '.svg') === fi)) {
    consola.error(`Missing icon for ${fi}`)
    exitCode++
  }
})

Object.keys(folderIcons).forEach((fi) => {
  if (!icons.some(i => basename(i, '.svg') === `folder_${fi}`)) {
    consola.error(`Missing folder icon for ${fi}`)
    exitCode++
  }
  if (!icons.some(i => basename(i, '.svg') === `folder_${fi}_open`)) {
    consola.error(`Missing open folder icon for ${fi}`)
    exitCode++
  }
})

if (exitCode === 0)
  consola.success('Integrity check passed.')

exit(exitCode)

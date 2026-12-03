/**
 * Parses JSONC (JSON with comments and trailing commas), as used by VSC theme files
 * @param text raw file content
 * @returns parsed value
 */
export function parseJsonc<T = unknown>(text: string): T {
  return JSON.parse(stripJsonc(text)) as T
}

/**
 * Removes comments, trailing commas and BOM from a JSONC string
 */
function stripJsonc(text: string) {
  const source = text.replace(/^\uFEFF/, '')

  let out = ''
  let inString = false
  let escaped = false
  let inLineComment = false
  let inBlockComment = false

  for (let i = 0; i < source.length; i++) {
    const char = source[i]
    const next = source[i + 1]

    if (inLineComment) {
      if (char === '\n') {
        inLineComment = false
        out += char
      }
      continue
    }

    if (inBlockComment) {
      if (char === '*' && next === '/') {
        inBlockComment = false
        i++
      }
      continue
    }

    if (inString) {
      out += char
      if (escaped)
        escaped = false
      else if (char === '\\')
        escaped = true
      else if (char === '"')
        inString = false
      continue
    }

    if (char === '"') {
      inString = true
      out += char
      continue
    }

    if (char === '/' && next === '/') {
      inLineComment = true
      i++
      continue
    }

    if (char === '/' && next === '*') {
      inBlockComment = true
      i++
      continue
    }

    if (char === ',' && isClosingAhead(source, i + 1))
      continue

    out += char
  }

  return out
}

/**
 * Checks whether the next relevant character closes an object/array
 */
function isClosingAhead(source: string, start: number) {
  for (let i = start; i < source.length; i++) {
    const char = source[i]
    const next = source[i + 1]

    if (char === ' ' || char === '\t' || char === '\n' || char === '\r')
      continue

    if (char === '/' && next === '/') {
      while (i < source.length && source[i] !== '\n')
        i++
      continue
    }

    if (char === '/' && next === '*') {
      i += 2
      while (i < source.length && !(source[i] === '*' && source[i + 1] === '/'))
        i++
      i++
      continue
    }

    return char === '}' || char === ']'
  }
  return false
}

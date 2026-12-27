import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const footerPath = join(root, 'src', 'app', 'footer', 'footer.ts')

const tag =
  process.env.BUILD_TAG ??
  execFileSync('git', ['describe', '--tags', '--always'], {
    cwd: root,
    encoding: 'utf8',
  }).trim()
const hash =
  (process.env.BUILD_HASH ??
    execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd: root,
      encoding: 'utf8',
    }).trim())
    .slice(0, 10)

const version = `${tag}, ${hash}`
const footer = readFileSync(footerPath, 'utf8')
const updated = footer.replace(/buildVer\s*=\s*"[^"]*"/, `buildVer = "${version}"`)

if (updated === footer) {
  throw new Error(`Could not find buildVer assignment in ${footerPath}`)
}

writeFileSync(footerPath, updated)
console.log(`Set build version: ${version}`)
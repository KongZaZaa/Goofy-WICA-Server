import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const footerPath = join(root, 'src', 'app', 'footer', 'footer.ts')

const tag = execFileSync('git', ['describe', '--tags', '--always'], {
  cwd: root,
  encoding: 'utf8',
}).trim()
const hash = execFileSync('git', ['rev-parse', '--short=10', 'HEAD'], {
  cwd: root,
  encoding: 'utf8',
}).trim()

const version = `${tag}, ${hash}`
const footer = readFileSync(footerPath, 'utf8')
const updated = footer.replace(/buildVer\s*=\s*"[^"]*"/, `buildVer = "${version}"`)

if (updated === footer) {
  throw new Error(`Could not find buildVer assignment in ${footerPath}`)
}

writeFileSync(footerPath, updated)
console.log(`Set build version: ${version}`)
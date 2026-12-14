import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const entry = process.argv[2] ?? 'slides.md'
const output = process.argv[3] ?? 'exports/icis-2026.pdf'
const slidevBin = fileURLToPath(
  new URL('../node_modules/@slidev/cli/bin/slidev.mjs', import.meta.url),
)

mkdirSync('exports', { recursive: true })

const args = [
  slidevBin,
  'export',
  entry,
  '--format',
  'pdf',
  '--output',
  output,
  '--timeout',
  '120000',
]

const result = spawnSync(process.execPath, args, { stdio: 'inherit' })

if (result.error) {
  console.error(result.error)
  process.exit(1)
}

process.exit(result.status ?? 1)

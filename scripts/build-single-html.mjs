import { spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { rolldown } from 'rolldown'

const root = process.cwd()
const entryMd = process.argv[2] ?? 'reframe.md'
const outFile = process.argv[3] ?? 'exports/icis-2026-offline.html'
const tmpDir = 'dist-single'
const slidevBin = resolve('node_modules/@slidev/cli/bin/slidev.mjs')

rmSync(join(root, tmpDir), { recursive: true, force: true })

const build = spawnSync(
  process.execPath,
  [slidevBin, 'build', entryMd, '--out', tmpDir],
  {
    stdio: 'inherit',
    env: { ...process.env, SINGLEFILE: '1' },
  },
)

if (build.status !== 0) {
  process.exit(build.status ?? 1)
}

const htmlPath = join(root, tmpDir, 'index.html')
const html = readFileSync(htmlPath, 'utf8')

const scriptMatch = html.match(/<script[^>]*\bsrc="([^"]+)"[^>]*><\/script>/)
const cssMatch = html.match(/<link[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/)
if (!scriptMatch || !cssMatch) {
  throw new Error('Could not find the built script and stylesheet in index.html')
}

const assetPath = (url) => join(root, tmpDir, url.replace(/^\//, ''))
const entryPath = assetPath(scriptMatch[1])
const cssPath = assetPath(cssMatch[1])

const bundle = await rolldown({
  input: entryPath,
  platform: 'browser',
})

const generated = await bundle.generate({
  format: 'esm',
  inlineDynamicImports: true,
  minify: true,
})
await bundle.close()

const chunks = generated.output.filter((item) => item.type === 'chunk')
if (chunks.length !== 1) {
  throw new Error(`Expected one JS chunk, got ${chunks.length}`)
}

const js = chunks[0].code.replace(/<\/script/gi, '<\\/script')
const css = readFileSync(cssPath, 'utf8').replace(/<\/style/gi, '<\\/style')

const icon = readFileSync(join(root, 'assets/deepseek-logo.svg'), 'utf8')
const iconUri = `data:image/svg+xml,${encodeURIComponent(icon)}`

const singleHtml = html
  .replace(/\s*<link[^>]*rel="icon"[^>]*>/i, () => `\n<link rel="icon" href="${iconUri}">`)
  .replace(/\s*<link[^>]*rel="modulepreload"[^>]*>/gi, () => '')
  .replace(/\s*<link[^>]*rel="stylesheet"[^>]*>/i, () => `\n<style>${css}</style>`)
  .replace(scriptMatch[0], () => `<script type="module">${js}</script>`)

mkdirSync(dirname(resolve(root, outFile)), { recursive: true })
writeFileSync(join(root, outFile), singleHtml, 'utf8')

const sizeMb = (Buffer.byteLength(singleHtml) / 1024 / 1024).toFixed(2)
console.log(`✓ single-file HTML written to ${outFile} (${sizeMb} MB)`)

import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parseSync } from '@slidev/parser'

const root = process.cwd()
const failures = []

function assert(condition, message) {
  if (!condition) failures.push(message)
}

function assertEqual(actual, expected, label) {
  assert(actual === expected, `${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`)
}

function assertClose(actual, expected, label, tolerance = 1e-9) {
  assert(
    typeof actual === 'number' && Math.abs(actual - expected) <= tolerance,
    `${label}: expected ${expected}, got ${actual}`,
  )
}

const data = JSON.parse(readFileSync(join(root, 'data/icis2026.json'), 'utf8'))
const slidesMd = readFileSync(join(root, 'slides.md'), 'utf8')
const parsed = parseSync(slidesMd, join(root, 'slides.md'))

/* --------------------------------------------------------------------------
   1. Authoritative paper snapshot (final revised ICIS 2026 short paper)
   -------------------------------------------------------------------------- */

assertEqual(
  data.paper.title,
  'Closed No More: How DeepSeek-R1 Reshaped the Productivity, Direction, and Openness of AI Innovation',
  'Paper title',
)
assertEqual(data.paper.venue, 'ICIS 2026', 'Venue')
assertEqual(data.paper.authors.length, 3, 'Author count')

const sampleExpected = {
  records: 2715140,
  organizations: 3787,
  orgMonthsBeforeExclusion: 111906,
  orgMonthsAnalysis: 108119,
  minPreReleases: 3,
  excludedBulkOrganizations: 51,
  bulkMonthlyThreshold: 200,
  robustnessMonthlyThreshold: 300,
  looLargestOrganizations: 15,
}
for (const [key, expected] of Object.entries(sampleExpected)) {
  assertEqual(data.sample[key], expected, `sample.${key}`)
}

const mainExpected = [
  {
    outcome: 'ModelCount',
    hypothesis: 'H1',
    estimator: 'PPML',
    estimate: 0.434,
    se: 0.177,
    pValue: '0.014',
    stars: '**',
    n: 81528,
    r2: 0.488,
  },
  {
    outcome: 'ShareBase',
    hypothesis: 'H2c',
    estimator: 'OLS',
    estimate: -0.076,
    se: 0.034,
    pValue: '0.027',
    stars: '**',
    n: 11884,
    r2: 0.415,
  },
  {
    outcome: 'ShareDeepSeek',
    hypothesis: 'H2a',
    estimator: 'OLS',
    estimate: 0.02,
    se: 0.006,
    pValue: '< 0.001',
    stars: '***',
    n: 11884,
    r2: 0.427,
  },
  {
    outcome: 'ShareDistill',
    hypothesis: 'H2b',
    estimator: 'OLS',
    estimate: 0.024,
    se: 0.012,
    pValue: '0.037',
    stars: '**',
    n: 11884,
    r2: 0.107,
  },
  {
    outcome: 'SharePermissive',
    hypothesis: 'H3',
    estimator: 'OLS',
    estimate: 0.156,
    se: 0.044,
    pValue: '< 0.001',
    stars: '***',
    n: 7863,
    r2: 0.496,
  },
]

assertEqual(data.mainResults.length, mainExpected.length, 'Main result row count')
for (let i = 0; i < mainExpected.length; i++) {
  const actual = data.mainResults[i]
  const expected = mainExpected[i]
  for (const key of ['outcome', 'hypothesis', 'estimator', 'estimate', 'se', 'pValue', 'stars', 'n', 'r2']) {
    assertEqual(actual[key], expected[key], `mainResults[${i}].${key}`)
  }
}

const descriptiveExpected = {
  ModelCount: { mean: 0.803, sd: 4.805, p75: 0, p90: 1, observations: 81528 },
  ShareBase: { mean: 0.757, sd: 0.396, p75: 1, p90: 1, observations: 11884 },
  ShareDeepSeek: { mean: 0.0059, sd: 0.0668, p75: 0, p90: 0, observations: 11884 },
  ShareDistill: { mean: 0.0108, sd: 0.0906, p75: 0, p90: 0, observations: 11884 },
  SharePermissive: { mean: 0.673, sd: 0.443, p75: 1, p90: 1, observations: 7863 },
}
assertEqual(data.descriptive.length, 14, 'Table 1 row count')
for (const [variable, expected] of Object.entries(descriptiveExpected)) {
  const actual = data.descriptive.find(row => row.variable === variable)
  assert(Boolean(actual), `Table 1 missing ${variable}`)
  if (!actual) continue
  for (const [key, value] of Object.entries(expected)) {
    assertEqual(actual[key], value, `descriptive.${variable}.${key}`)
  }
}

const pretrendExpected = [0.799, 0.533, 0.454, 0.905, 0.379]
assertEqual(data.robustness.pretrendP.length, 5, 'Pre-trend outcome count')
for (let i = 0; i < pretrendExpected.length; i++) {
  assertEqual(
    data.robustness.pretrendP[i].p,
    pretrendExpected[i],
    `pretrendP[${i}]`,
  )
}

const thresholdExpected = [0.619, -0.076, 0.021, 0.024, 0.154]
assertEqual(data.robustness.threshold300.length, 5, 'Threshold-300 outcome count')
for (let i = 0; i < thresholdExpected.length; i++) {
  assertEqual(
    data.robustness.threshold300[i].estimate,
    thresholdExpected[i],
    `threshold300[${i}]`,
  )
}

/* --------------------------------------------------------------------------
   2. Derived magnitudes must be internally consistent with reported estimates
   -------------------------------------------------------------------------- */

const mc = data.mainResults.find(row => row.outcome === 'ModelCount')
const base = data.mainResults.find(row => row.outcome === 'ShareBase')
const deepseek = data.mainResults.find(row => row.outcome === 'ShareDeepSeek')
const distill = data.mainResults.find(row => row.outcome === 'ShareDistill')

assertClose(
  Number(((Math.exp(mc.estimate) - 1) * 100).toFixed(1)),
  data.magnitudes.modelCount.fullTreatmentPct,
  'ModelCount full-treatment percent',
  0.05,
)
assertClose(
  Number(((Math.exp(mc.estimate * data.magnitudes.modelCount.p75) - 1) * 100).toFixed(1)),
  data.magnitudes.modelCount.p75Pct,
  'ModelCount P75 percent',
  0.05,
)
assertClose(
  Number(((Math.exp(mc.estimate * data.magnitudes.modelCount.p90) - 1) * 100).toFixed(1)),
  data.magnitudes.modelCount.p90Pct,
  'ModelCount P90 percent',
  0.05,
)
assertClose(
  Number((deepseek.estimate * 100).toFixed(1)),
  data.magnitudes.directionFullTreatmentPp.shareDeepSeek,
  'ShareDeepSeek full-treatment pp',
  0.05,
)
assertClose(
  Number((distill.estimate * 100).toFixed(1)),
  data.magnitudes.directionFullTreatmentPp.shareDistill,
  'ShareDistill full-treatment pp',
  0.05,
)
assertClose(
  Number((base.estimate * 100).toFixed(1)),
  data.magnitudes.directionFullTreatmentPp.shareBase,
  'ShareBase full-treatment pp',
  0.05,
)

/* --------------------------------------------------------------------------
   3. Presentation structure, layouts, and speaker notes
   -------------------------------------------------------------------------- */

assertEqual(parsed.slides.length, 11, 'Slide count')

const layoutNames = new Set(
  readdirSync(join(root, 'layouts'))
    .filter(file => file.endsWith('.vue'))
    .map(file => file.replace(/\.vue$/, '')),
)

const requiredStrings = [
  'Closed No More',
  'Wanfang Hou',
  'Zhewen Liang',
  'Lele Kang',
  'DeepSeek-R1',
  'Asymmetric openness',
  'Openness–dependence paradox',
  'H1',
  'H2',
  'H3',
]

for (const text of requiredStrings) {
  assert(slidesMd.includes(text), `slides.md is missing required text: ${text}`)
}

let totalSeconds = 0
parsed.slides.forEach((slide, index) => {
  const slideNo = index + 1
  const layout = slide.frontmatter?.layout
  assert(Boolean(layout), `Slide ${slideNo} has no layout`)
  if (layout) {
    assert(layoutNames.has(layout), `Slide ${slideNo} uses unknown layout: ${layout}`)
  }
  assert(Boolean((slide.contentRaw ?? '').trim()), `Slide ${slideNo} has no content`)

  const note = (slide.note ?? '').trim()
  assert(note.length >= 60, `Slide ${slideNo} speaker notes are missing or too short`)
  const timing = note.match(/^\[~(\d+):(\d{2})\]/)
  assert(Boolean(timing), `Slide ${slideNo} speaker notes should start with a [~m:ss] timing cue`)
  if (timing) {
    totalSeconds += Number(timing[1]) * 60 + Number(timing[2])
  }
})

assert(
  totalSeconds >= 600 && totalSeconds <= 720,
  `Speaker-note timing should total 10-12 minutes; got ${totalSeconds}s`,
)

/* --------------------------------------------------------------------------
   4. Guard against stale v3 numbers and placeholders in presentation sources
   -------------------------------------------------------------------------- */

const sourceFiles = [
  'slides.md',
  ...readdirSync(join(root, 'components'))
    .filter(file => file.endsWith('.vue'))
    .map(file => `components/${file}`),
  'data/icis2026.json',
]

const forbidden = [
  '85,045',
  '12,361',
  '8,146',
  '7,820',
  '0.4148',
  '0.0885',
  '0.0273',
  '0.0332',
  '0.1467',
  '0.1544',
  'Disruptive Open Source and the Restructuring of AI Innovation',
  'TODO',
  'TBD',
  'Lorem ipsum',
]

for (const relativePath of sourceFiles) {
  const fullPath = join(root, relativePath)
  assert(existsSync(fullPath), `Missing source file: ${relativePath}`)
  if (!existsSync(fullPath)) continue
  const content = readFileSync(fullPath, 'utf8')
  for (const needle of forbidden) {
    assert(
      !content.includes(needle),
      `${relativePath} contains stale or placeholder text: ${needle}`,
    )
  }
}

/* --------------------------------------------------------------------------
   Report
   -------------------------------------------------------------------------- */

if (failures.length > 0) {
  console.error('Content validation failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log('Content validation passed.')
console.log(`  Slides: ${parsed.slides.length}`)
console.log(`  Speaker-note timing total: ${Math.floor(totalSeconds / 60)}m ${totalSeconds % 60}s`)
console.log(`  Main-result rows verified: ${data.mainResults.length}`)
console.log(`  Table 1 rows verified: ${data.descriptive.length}`)

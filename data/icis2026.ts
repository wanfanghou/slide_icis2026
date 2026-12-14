import raw from './icis2026.json'

export interface Author {
  name: string
  affiliation: string
}

export interface PaperMeta {
  title: string
  shortTitle: string
  venue: string
  documentType: string
  authors: Author[]
  eventDate: string
  eventLabel: string
}

export interface SampleSummary {
  records: number
  period: string
  organizations: number
  orgMonthsBeforeExclusion: number
  orgMonthsAnalysis: number
  minPreReleases: number
  excludedBulkOrganizations: number
  bulkMonthlyThreshold: number
  robustnessMonthlyThreshold: number
  looLargestOrganizations: number
  partiallyTreatedMonth: string
  firstPostMonth: string
}

export interface DescriptiveStat {
  variable: string
  observations: number
  mean: number
  sd: number
  min: number
  p75: number
  p90: number
  max: number
}

export interface MainResult {
  id: string
  column: number
  hypothesis: string
  outcome: string
  subtitle: string
  estimator: 'PPML' | 'OLS'
  estimate: number
  se: number
  pValue: string
  stars: string
  n: number
  r2: number
  sample: string
}

export interface Magnitudes {
  modelCount: {
    fullTreatmentPct: number
    p75: number
    p75Pct: number
    p90: number
    p90Pct: number
  }
  directionFullTreatmentPp: {
    shareDeepSeek: number
    shareDistill: number
    shareBase: number
  }
}

export interface Robustness {
  pretrendWindow: string
  pretrendP: Array<{ outcome: string; p: number }>
  threshold300: Array<{ outcome: string; estimate: number; pValue: string }>
}

export const paper = raw.paper as PaperMeta
export const sample = raw.sample as SampleSummary
export const descriptive = raw.descriptive as DescriptiveStat[]
export const mainResults = raw.mainResults as MainResult[]
export const magnitudes = raw.magnitudes as Magnitudes
export const robustness = raw.robustness as Robustness

export const descriptiveByVariable = Object.fromEntries(
  descriptive.map(stat => [stat.variable, stat]),
) as Record<string, DescriptiveStat>

export const mainResultByOutcome = Object.fromEntries(
  mainResults.map(result => [result.outcome, result]),
) as Record<string, MainResult>

export const paperAuthors = paper.authors
  .map(author => `${author.name} (${author.affiliation})`)
  .join(', ')

export function formatCount(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}

export function formatEstimate(value: number): string {
  const sign = value < 0 ? '−' : ''
  return `${sign}${Math.abs(value).toFixed(3)}`
}

export function formatSe(value: number): string {
  return `(${value.toFixed(3)})`
}

export function formatR2(value: number): string {
  return value.toFixed(3)
}

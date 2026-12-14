# Content Provenance

## Authoritative source

- **Paper:** *Closed No More: How DeepSeek-R1 Reshaped the Productivity, Direction, and Openness of AI Innovation*
- **Authors:** Wanfang Hou (National University of Singapore), Zhewen Liang (Nanjing University), Lele Kang (Nanjing University)
- **Venue:** ICIS 2026, Short Paper
- **Version used:** Final revised submission (`ICIS_Short_Paper_Submission_Revised.docx`, dated 2026-09-01 in the author's project archive)

Earlier drafts with different sample sizes and coefficients were intentionally not used. The validation script rejects their stale values.

## Mapping from paper to presentation data

All numbers live in `data/icis2026.json`.

| Presentation element | Paper source |
| --- | --- |
| Sample counts | Data and Method: 2,715,140 records; 3,787 organizations; 111,906 org-months before excluding January 2025; 108,119 after exclusion; 51 bulk organizations excluded; threshold 200 |
| Descriptive statistics | Table 1 (all 14 rows retained in the data file; chart uses ModelCount, ShareBase, ShareDeepSeek, ShareDistill, SharePermissive) |
| Main DID estimates | Table 2: coefficients, standard errors, significance stars, p-values reported in text, estimator, N, pseudo/adj. R² |
| Productivity magnitudes | Findings, Productivity (H1): +54.3% at full treatment; +24.2% at P75 (0.50); +49.3% at P90 (0.923) |
| Direction magnitudes | Findings, Direction (H2): +2.0 pp, +2.4 pp, −7.6 pp at full treatment |
| Pre-trend tests | Robustness: joint pre-trend p-values 0.799, 0.533, 0.454, 0.905, 0.379 for common window k = −5 to k = −3 |
| Threshold robustness | Robustness: threshold 300 estimates 0.619, −0.076, 0.021, 0.024, 0.154 with reported p-values |
| Leave-one-out | Robustness: dropping each of the 15 largest organizations one at a time preserves expected signs and significance |

## Interpretation boundaries preserved in the slides

- H3 (`SharePermissive`) is framed as a **secondary governance implication** and an **ecosystem-level openness response**, not an isolated organizational licensing decision. The slides explicitly note that the measure may include mechanical license inheritance among DeepSeek-derived models.
- H1 magnitudes use the PPML transformation reported in the paper.
- The deck does not report event-study coefficient paths, placebo estimates, or robustness checks that are not included in the final revised short paper.
- Limitations on the robustness slide mirror the paper: single focal release, proxy for absorptive capacity, self-reported incomplete metadata, public Hugging Face releases only, and possible mechanical license inheritance.

## Verification

Run:

```bash
npm run validate
```

The script verifies:

1. Paper title, venue, author count, and sample counts.
2. All five main DID estimates, standard errors, stars, p-values, N, and R² values.
3. Key Table 1 descriptive statistics.
4. Pre-trend p-values and threshold-300 robustness estimates.
5. Internal consistency of derived full-treatment magnitudes.
6. Slide count (11), layout existence, speaker notes, and 10–12 minute total timing.
7. Absence of stale earlier-draft numbers and placeholder text in presentation sources.

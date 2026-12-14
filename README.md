# Academic Slides Studio

A reusable, open-source web-based academic presentation system built with **Slidev**, **Vue 3**, **TypeScript**, **KaTeX**, and **ECharts**.

The first production deck is an 11-slide, 10–12 minute ICIS 2026 research presentation based on the short paper:

> **Closed No More: How DeepSeek-R1 Reshaped the Productivity, Direction, and Openness of AI Innovation**
> Wanfang Hou (National University of Singapore), Zhewen Liang (Nanjing University), Lele Kang (Nanjing University)

The visual language is inspired by the minimal, whitespace-first academic presentation style of [Yanwei Sun's Pricing AI as a Service slides](https://yanwei-sun.github.io/slide_pricing_AI/#1). No third-party source code or assets are copied.

## Features

- 16:9 presentation canvas with a minimal academic theme
- Keyboard navigation and fullscreen presentation
- Speaker notes in Slidev presenter mode
- KaTeX equations in Markdown
- Editable ECharts visualizations rendered to SVG
- Reusable slide layouts and Vue components
- Single-source empirical data with automated consistency validation
- PDF export via Playwright Chromium
- Automated validation, build, PDF artifact, and GitHub Pages deployment

## Quick start

Requirements: Node.js 22.12+ and npm.

```bash
npm install
npm run dev
```

The local presentation opens at `http://localhost:3030` by default (Slidev may choose another port if 3030 is busy).

For presenting from another device on the same network:

```bash
npm run dev:remote
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Slidev development server |
| `npm run dev:remote` | Start the dev server on all network interfaces |
| `npm run validate` | Validate slide count, speaker-note timing, layouts, and empirical values against the paper snapshot |
| `npm run typecheck` | Run `vue-tsc` type checking |
| `npm run build` | Build the static Slidev site into `dist/` |
| `npm run export` | Export the 16:9 presentation to `exports/icis-2026.pdf` |
| `npm run check` | Run validation, type checking, and a production build |

## Presenting

Slidev provides presentation controls out of the box:

| Key / action | Function |
| --- | --- |
| `→` / `Space` | Next slide |
| `←` | Previous slide |
| `F` | Enter / exit fullscreen |
| `O` | Slide overview |
| `G` | Go to a specific slide |
| `D` | Toggle color schema |
| Presenter mode | Open `http://localhost:3030/#/presenter/` or click **Presenter Mode** |

Speaker notes are written as HTML comments at the end of each slide in `slides.md`. They are visible in presenter mode and hidden during normal presentation and PDF export.

To export a PDF locally, install the browser once and run the export command:

```bash
npx playwright install chromium
npm run export
```

The PDF is written to `exports/icis-2026.pdf` with one 16:9 page per slide.

## Project structure

```text
.
├── slides.md                      # 11-slide ICIS 2026 presentation content and notes
├── style.css                      # Minimal academic theme and reusable styling primitives
├── layouts/
│   ├── academic.vue               # Standard content slide with section label, footer, page number
│   ├── academic-cover.vue         # Title slide
│   └── academic-closing.vue       # Closing / contribution slide
├── components/
│   ├── AcademicPanel.vue          # Surface panel with optional kicker and title
│   ├── AsymmetricOpennessDiagram.vue  # Editable SVG conceptual diagram
│   ├── Callout.vue                # Key-takeaway callout
│   ├── DescriptiveChart.vue       # ECharts chart built from Table 1 data
│   ├── EChart.vue                 # Reusable SVG ECharts wrapper
│   ├── HypothesisCard.vue         # Hypothesis card
│   ├── PretrendChart.vue          # ECharts chart built from pre-trend p-values
│   ├── ResultsTable.vue           # Academic three-line results table from data
│   ├── StatCard.vue               # KPI / magnitude card
│   └── TwoColumn.vue              # Responsive two-column grid
├── data/
│   ├── icis2026.json              # Authoritative empirical values from the final revised paper
│   └── icis2026.ts                # Typed accessors and formatting helpers
├── scripts/
│   ├── validate-content.mjs       # Automated content and empirical consistency checks
│   └── export-pdf.mjs             # Cross-platform PDF export wrapper
├── docs/
│   ├── ARCHITECTURE.md            # Architectural decisions
│   ├── CONTENT_SOURCE.md          # Paper provenance and number mapping
│   └── ROADMAP.md                 # Development roadmap
└── .github/workflows/deploy.yml   # Validation, build, PDF export, and GitHub Pages deployment
```

## Editing content

- Edit slide text, layout selection, and speaker notes in `slides.md`.
- Edit all empirical coefficients, sample sizes, descriptive statistics, pre-trend p-values, and robustness estimates in `data/icis2026.json`. Components read from this file; do not duplicate numbers in Markdown.
- After changing empirical values, update the expected snapshot in `scripts/validate-content.mjs` only when the authoritative paper itself changes, then run `npm run validate`.
- Keep each slide's speaker-note comment starting with a `[~m:ss]` timing cue. The validation script checks that the total timing stays within the 10–12 minute target.

## GitHub Pages deployment

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` or manually run the **Validate, build, and deploy** workflow.

The workflow:

- runs content validation and TypeScript checks,
- exports the PDF and uploads it as a workflow artifact,
- builds the static site with the repository-name base path,
- deploys `dist/` to GitHub Pages.

The built presentation uses hash routing (`routerMode: hash`), so slide URLs work on GitHub Pages project sites without server-side rewrite rules. No generated file needs manual modification.

## Data provenance and research integrity

The presentation is grounded in the final revised ICIS 2026 short paper. All reported coefficients, standard errors, sample sizes, R² values, descriptive statistics, pre-trend p-values, and robustness values are stored in `data/icis2026.json` and verified by `npm run validate`. Event-study plots and robustness results are never fabricated; the deck only reports values stated in the paper.

See [docs/CONTENT_SOURCE.md](docs/CONTENT_SOURCE.md) for the exact mapping.

## Documentation

- [Architecture decisions](docs/ARCHITECTURE.md)
- [Content provenance](docs/CONTENT_SOURCE.md)
- [Development roadmap](docs/ROADMAP.md)

## License

MIT — see [LICENSE](LICENSE).

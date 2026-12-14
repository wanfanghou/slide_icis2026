# Architecture Decisions

## 1. Slidev as the presentation runtime

**Decision:** Use Slidev (`@slidev/cli`) with Vue 3 and TypeScript, plus KaTeX and ECharts.

**Rationale:** Slidev provides presentation-grade keyboard navigation, fullscreen mode, presenter mode, speaker notes, PDF export, and static-site build output without building a custom presentation engine. It keeps slides in Markdown while allowing Vue components for academic figures and tables.

## 2. Local minimal theme with `theme: none`

**Decision:** Disable the packaged default theme and define the academic theme locally in `style.css`, `layouts/`, and `components/`.

**Rationale:** The goal is a maintainable, branded academic look without inheriting a large theme dependency or external font/CDN requirements. Local layouts make the visual system transparent, editable, and portable. All typography uses system font stacks for deterministic local and CI rendering.

## 3. Separate content, data, and rendering

**Decision:**

- `slides.md` holds narrative structure, layout selection, and speaker notes.
- `data/icis2026.json` holds every empirical value and is the single source of truth.
- `components/` renders tables, charts, diagrams, cards, and callouts from that data.

**Rationale:** Separating facts from presentation prevents drift between slides and the paper. Updating a coefficient or sample size happens in one place. Components stay reusable across future decks.

## 4. Editable figures and diagrams

**Decision:** Use ECharts for empirical charts and a Vue/SVG component for the conceptual asymmetry diagram.

**Rationale:** Both remain editable in source control, scale cleanly in PDF export, and avoid raster screenshots. ECharts uses the SVG renderer with animations disabled so static export is deterministic.

## 5. Automated validation of empirical facts

**Decision:** `scripts/validate-content.mjs` checks the data file against a snapshot of the authoritative paper, verifies derived magnitudes, checks slide count and speaker-note timing, and rejects stale numbers from earlier drafts.

**Rationale:** Empirical presentations are vulnerable to silent copy errors. A deterministic CI check protects against outdated coefficients, missing notes, wrong slide counts, and placeholder text.

## 6. PDF export via Playwright Chromium

**Decision:** Use `scripts/export-pdf.mjs`, which invokes the local Slidev CLI through Node's executable path and writes `exports/icis-2026.pdf`.

**Rationale:** Spawning `npx` directly is brittle on Windows. Resolving the local Slidev entry point and running it with the current Node executable is cross-platform. Playwright Chromium is a dev dependency and is installed once locally or in CI.

## 7. GitHub Pages with hash routing and automatic base path

**Decision:** Set `routerMode: hash` in the deck frontmatter and build with `--base "/${{ github.event.repository.name }}/"` in GitHub Actions.

**Rationale:** Hash routing avoids 404s on GitHub Pages project sites, while the workflow injects the correct repository subpath at build time. Generated files are never edited manually.

## 8. CI workflow responsibilities

**Decision:** A single workflow validates content, type-checks, exports the PDF, builds the static site, uploads the PDF artifact, and deploys to GitHub Pages from `main`.

**Rationale:** This keeps quality gates and deployment in one place and guarantees the deployed site is the exact artifact that passed validation and export checks.

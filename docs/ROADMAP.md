# Development Roadmap

## Phase 1 — Completed

- Maintainable Slidev + Vue 3 + TypeScript project
- Minimal academic theme with 16:9 canvas
- Reusable layouts: content, cover, closing
- Reusable components: panels, callouts, stat cards, hypothesis cards, results table, ECharts wrapper, charts, editable SVG diagram
- Keyboard navigation, fullscreen, presenter mode, speaker notes, PDF export
- 11-slide ICIS 2026 presentation with verified empirical values
- Content validation, type checking, PDF export, GitHub Pages workflow
- Documentation and architectural decisions

## Phase 2 — Candidate enhancements

- Extract the local theme into a versioned Slidev theme package once a second deck needs it
- Add a citation component with consistent author–year styling and a references slide layout
- Add a small figure/table registry so decks can compose reusable empirical exhibits
- Add optional dark-mode palette with print-safe export checks
- Add automated screenshot diffing for visual regression of key slides
- Add a slide-level asset checklist and broken-link checker
- Add multi-deck support (one folder per presentation) with shared theme and components
- Add a presenter timer component aligned with the speaker-note timing budget

## Phase 3 — Reusable platform capabilities

- Interactive figure exploration while keeping a static export fallback
- Deck metadata export for conference submission systems
- Speaker-notes handout export with reliable cross-router behavior
- Reusable academic layout presets for theory, method, results, and contribution slides
- Template gallery and starter deck generator

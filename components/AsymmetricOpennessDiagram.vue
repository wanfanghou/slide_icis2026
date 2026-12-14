<template>
  <svg
    class="diagram-svg"
    viewBox="0 0 840 240"
    role="img"
    aria-labelledby="asymmetric-openness-title asymmetric-openness-desc"
  >
    <title id="asymmetric-openness-title">Asymmetric openness of a foundation-model release</title>
    <desc id="asymmetric-openness-desc">
      Artifact openness is high because trained weights, permissive licenses, and distillation
      routes are available. Process openness is partial because training data, code, engineering
      decisions, and compute are not equivalently disclosed. This configuration lowers the cost of
      building on R1 more than the cost of building an alternative.
    </desc>

    <defs>
      <marker id="ao-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309" />
      </marker>
      <marker id="ao-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 8 5 L 0 9 z" fill="#9aa3af" />
      </marker>
    </defs>

    <!-- Artifact openness -->
    <rect x="0" y="4" width="392" height="144" rx="10" fill="#faf8f4" stroke="#b45309" stroke-width="1.4" />
    <text class="svg-eyebrow" x="18" y="27" fill="#b45309">ARTIFACT OPENNESS</text>
    <text class="svg-title svg-serif" x="18" y="55" fill="#1c2128">High</text>
    <text class="svg-body" x="18" y="80" fill="#3d4652">Trained weights · permissive license</text>
    <text class="svg-body" x="18" y="99" fill="#3d4652">Public reasoning &amp; distillation route</text>
    <text class="svg-note" x="18" y="128" fill="#b45309">executable · adaptable · transmissible</text>

    <!-- Divider -->
    <text class="svg-vs" x="420" y="80" text-anchor="middle" fill="#9aa3af">VS</text>

    <!-- Process openness -->
    <rect x="448" y="4" width="392" height="144" rx="10" fill="#ffffff" stroke="#cfc8bc" stroke-width="1.3" stroke-dasharray="6 4" />
    <text class="svg-eyebrow" x="466" y="27" fill="#697382">PROCESS OPENNESS</text>
    <text class="svg-title svg-serif" x="466" y="55" fill="#3d4652">Partial</text>
    <text class="svg-body" x="466" y="80" fill="#697382">Training data · code &amp; parameters</text>
    <text class="svg-body" x="466" y="99" fill="#697382">Engineering decisions &amp; compute</text>
    <text class="svg-note" x="466" y="128" fill="#a03a3a">not equivalently disclosed</text>

    <!-- Connectors -->
    <path d="M 196 148 L 196 170" fill="none" stroke="#b45309" stroke-width="1.4" marker-end="url(#ao-arrow-accent)" />
    <path d="M 644 148 L 644 170" fill="none" stroke="#9aa3af" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#ao-arrow-muted)" />

    <!-- Bottom implication -->
    <rect x="0" y="176" width="840" height="58" rx="9" fill="#fdf3e5" stroke="#e8c9a3" stroke-width="1" />
    <text class="svg-eyebrow" x="420" y="198" text-anchor="middle" fill="#b45309">ASYMMETRIC OPENNESS</text>
    <text class="svg-impl" x="420" y="219" text-anchor="middle" fill="#3d4652">
      Lowers the cost of building on R1 more than the cost of building an independent alternative
    </text>
  </svg>
</template>

<style scoped>
.diagram-svg text {
  font-family: var(--font-sans);
}

.diagram-svg .svg-serif {
  font-family: var(--font-serif);
}

.svg-eyebrow {
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.svg-title {
  font-size: 24px;
  font-weight: 600;
}

.svg-body {
  font-size: 12.5px;
}

.svg-note {
  font-size: 11px;
}

.svg-vs {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 1px;
}

.svg-impl {
  font-size: 12.8px;
}
</style>

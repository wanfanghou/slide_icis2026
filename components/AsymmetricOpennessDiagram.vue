<template>
  <svg
    class="diagram-svg"
    viewBox="0 0 840 230"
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

    <!-- Artifact openness -->
    <line x1="0" y1="0" x2="392" y2="0" stroke="#b08a3e" stroke-width="1.5" />
    <text class="svg-label" x="0" y="26" fill="#6f747d">Artifact openness</text>
    <text class="svg-title svg-serif" x="0" y="64" fill="#1b1d21">High</text>
    <text class="svg-body" x="0" y="94" fill="#3f444c">Trained weights · permissive license</text>
    <text class="svg-body" x="0" y="116" fill="#3f444c">Public reasoning &amp; distillation route</text>
    <text class="svg-note" x="0" y="148" fill="#8a6a2a">executable · adaptable · transmissible</text>

    <!-- Divider -->
    <text class="svg-vs" x="420" y="64" text-anchor="middle" fill="#9aa0a8">vs</text>

    <!-- Process openness -->
    <line x1="448" y1="0" x2="840" y2="0" stroke="#cfc9bd" stroke-width="1.5" />
    <text class="svg-label" x="448" y="26" fill="#6f747d">Process openness</text>
    <text class="svg-title svg-serif" x="448" y="64" fill="#3f444c">Partial</text>
    <text class="svg-body" x="448" y="94" fill="#6f747d">Training data · code &amp; parameters</text>
    <text class="svg-body" x="448" y="116" fill="#6f747d">Engineering decisions &amp; compute</text>
    <text class="svg-note" x="448" y="148" fill="#9d3c3c">not equivalently disclosed</text>

    <!-- Bottom implication -->
    <line x1="0" y1="178" x2="840" y2="178" stroke="#e5e2db" stroke-width="1" />
    <text class="svg-impl svg-serif" x="420" y="207" text-anchor="middle" fill="#3f444c">
      Lowers the cost of building on R1 more than the cost of building an alternative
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

.svg-label {
  font-size: 14px;
  font-weight: 500;
}

.svg-title {
  font-size: 30px;
  font-weight: 600;
}

.svg-body {
  font-size: 15px;
}

.svg-note {
  font-size: 13.5px;
}

.svg-vs {
  font-size: 13px;
}

.svg-impl {
  font-size: 16px;
}
</style>

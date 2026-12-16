<template>
  <div class="ctrl-layout">
    <aside class="ctrl-side">
      <div class="ctrl-title">Controls <span class="ctrl-lag">Lag</span></div>
      <div class="ctrl-lag-note">All controls are lagged one month (t−1)</div>
    </aside>

    <div class="ctrl-main">
      <div class="ctrl-grid">
        <div class="ctrl-item">
          <div class="ctrl-name">Task diversification <span class="ctrl-hhi">HHI</span></div>
          <div class="ctrl-def">HHI of task tags across the organization’s AI models last month (e.g. text-generation vs. text-to-image)</div>
        </div>
        <div class="ctrl-item">
          <div class="ctrl-name">Task breadth</div>
          <div class="ctrl-def">Number of distinct task types</div>
        </div>
        <div class="ctrl-item">
          <div class="ctrl-name">Organizational scale</div>
          <div class="ctrl-def">Log count of AI models released through last month</div>
        </div>
        <div class="ctrl-item">
          <div class="ctrl-name">Platform experience</div>
          <div class="ctrl-def">Log months active on Hugging Face through last month</div>
        </div>
        <div class="ctrl-item">
          <div class="ctrl-name">Framework breadth</div>
          <div class="ctrl-def">Diversity of frameworks used (e.g. TensorFlow vs. Transformers)</div>
        </div>
        <div class="ctrl-item">
          <div class="ctrl-name">Recent activity</div>
          <div class="ctrl-def">Whether any AI model was released in the past 6 months</div>
        </div>
      </div>

      <div class="ctrl-fixed">
        <div class="ctrl-fixed-label">Fixed effects</div>
        <div class="ctrl-fixed-value">Organization and year-month</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ctrl-layout {
  display: grid;
  grid-template-columns: 210px 1fr;
  gap: 36px;
  align-items: start;
  padding-top: 4px;
}

.ctrl-title {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.12;
  color: var(--ink);
}

.ctrl-lag {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-line);
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.4;
  text-transform: uppercase;
  color: var(--accent-strong);
  transform: translateY(-3px);
}

.ctrl-lag-note {
  margin-top: 10px;
  font-family: var(--font-sans);
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--muted);
}

.ctrl-main {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ctrl-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 28px;
  row-gap: 16px;
}

.ctrl-item {
  padding: 10px 12px;
  border-left: 2px solid var(--line);
  background: #faf9f6;
  border-radius: 0 8px 8px 0;
}

.ctrl-name {
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--ink);
}

.ctrl-hhi {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  color: var(--muted);
}

.ctrl-def {
  margin-top: 4px;
  font-family: var(--font-sans);
  font-size: 12.5px;
  line-height: 1.4;
  color: var(--ink-soft);
}

.ctrl-fixed {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 10px 12px;
  border-top: 1px solid var(--line);
}

.ctrl-fixed-label {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  color: var(--ink);
}

.ctrl-fixed-value {
  font-family: var(--font-serif);
  font-size: 20px;
  color: var(--ink-soft);
}
</style>

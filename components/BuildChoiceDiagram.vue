<template>
  <div class="choice-diagram">
    <div class="choice-root">
      <div class="choice-root-text">We are an AI model vendor</div>
      <div class="choice-root-sub">so we can sell it to other IS scholars.</div>
    </div>

    <svg
      class="choice-branches"
      viewBox="0 0 180 340"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <marker id="choice-arrow-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#b08a3e" />
        </marker>
        <marker id="choice-arrow-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#9aa0a8" />
        </marker>
      </defs>

      <circle cx="2" cy="170" r="4" fill="#b08a3e" />

      <g v-click="1">
        <path
          d="M 2 170 C 78 170, 88 76, 166 76"
          fill="none"
          stroke="#b08a3e"
          stroke-width="2"
          vector-effect="non-scaling-stroke"
          marker-end="url(#choice-arrow-gold)"
        />
      </g>
      <g v-click="2">
        <path
          d="M 2 170 C 78 170, 88 264, 166 264"
          fill="none"
          stroke="#9aa0a8"
          stroke-width="2"
          vector-effect="non-scaling-stroke"
          marker-end="url(#choice-arrow-gray)"
        />
      </g>
    </svg>

    <div class="choice-options">
      <div v-click="1" class="choice-option choice-open">
        <div class="choice-title">Build on an open-source AI model</div>
        <div class="choice-groups">
          <div class="choice-group benefit">
            <div class="choice-group-title">Benefit</div>
            <ul>
              <li>Fast to build</li>
              <li>Open weights let us adapt and modify it</li>
            </ul>
          </div>
          <div class="choice-group cost">
            <div class="choice-group-title">Cost</div>
            <ul>
              <li>Dependent on the base model staying open and workable</li>
            </ul>
          </div>
        </div>
      </div>
      <div v-click="2" class="choice-option choice-scratch">
        <div class="choice-title">Train from scratch</div>
        <div class="choice-groups">
          <div class="choice-group benefit">
            <div class="choice-group-title">Benefit</div>
            <ul>
              <li>Full control if it works</li>
            </ul>
          </div>
          <div class="choice-group cost">
            <div class="choice-group-title">Cost</div>
            <ul>
              <li>From 0 to 1: high effort</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.choice-diagram {
  display: grid;
  grid-template-columns: 275px 185px 1fr;
  grid-template-rows: 1fr 1fr;
  height: 300px;
  align-items: stretch;
}

.choice-root {
  grid-column: 1;
  grid-row: 1 / span 2;
  align-self: center;
  padding: 18px 20px;
  background: #faf9f6;
  border: 1px solid #e5e2db;
  border-left: 3px solid #b08a3e;
  border-radius: 0 10px 10px 0;
}

.choice-root-text {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  line-height: 1.22;
  color: var(--ink);
}

.choice-root-sub {
  margin-top: 9px;
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.35;
  color: var(--ink-soft);
}

.choice-branches {
  grid-column: 2;
  grid-row: 1 / span 2;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.choice-options {
  grid-column: 3;
  grid-row: 1 / span 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.choice-option {
  padding: 10px 14px 12px;
  background: #faf9f6;
  border: 1px solid var(--line);
  border-radius: 10px;
}

.choice-open {
  border-top: 2px solid #b08a3e;
}

.choice-scratch {
  border-top: 2px solid #b9b2a3;
}

.choice-title {
  font-family: var(--font-serif);
  font-size: 23px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--ink);
}

.choice-groups {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 8px;
}

.choice-group-title {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
}

.benefit .choice-group-title {
  color: #8a6a2a;
}

.cost .choice-group-title {
  color: #b65b3c;
}

.choice-group ul {
  margin: 4px 0 0;
  padding-left: 1.05em;
  list-style: disc;
}

.choice-group li {
  font-size: 13.5px;
  line-height: 1.4;
  color: var(--ink-soft);
}

.choice-group li + li {
  margin-top: 3px;
}

.benefit li::marker {
  color: #b08a3e;
}

.cost li::marker {
  color: #b65b3c;
}
</style>

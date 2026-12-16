<template>
  <div class="shock-diagram">
    <div class="shock-vendor">
      <div class="shock-vendor-text">We are an AI model vendor</div>
      <div class="shock-vendor-sub">We want to build an IS-specific AI model.</div>
    </div>

    <svg
      v-click.hide="1"
      class="shock-direct"
      viewBox="0 0 336 250"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <marker id="shock-direct-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#b08a3e" />
        </marker>
        <marker id="shock-direct-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#9aa0a8" />
        </marker>
      </defs>
      <circle cx="2" cy="125" r="4" fill="#b08a3e" />
      <path
        d="M 2 125 C 96 125, 116 60, 330 60"
        fill="none"
        stroke="#b08a3e"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
        marker-end="url(#shock-direct-gold)"
      />
      <path
        d="M 2 125 C 96 125, 116 190, 330 190"
        fill="none"
        stroke="#9aa0a8"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
        marker-end="url(#shock-direct-gray)"
      />
    </svg>

    <svg
      class="shock-vendor-arrow"
      viewBox="0 0 56 250"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <marker id="shock-arrow-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#9aa0a8" />
        </marker>
      </defs>
      <g v-click="1">
        <path
          d="M 2 125 L 50 125"
          fill="none"
          stroke="#9aa0a8"
          stroke-width="2"
          vector-effect="non-scaling-stroke"
          marker-end="url(#shock-arrow-gray)"
        />
      </g>
    </svg>

    <div v-click="1" class="shock-deepseek">
      <div class="shock-badge">Shock</div>
      <svg class="deepseek-whale" viewBox="0 0 24 24" role="img" aria-label="DeepSeek">
        <path
          fill="#5786FE"
          d="M23.748 4.651c-.254-.124-.364.113-.512.233-.051.04-.094.09-.137.137-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.155-.708-.311-.955-.65-.172-.24-.219-.509-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.094.172.187.129.323-.082.28-.18.553-.266.833-.055.179-.137.218-.328.14a5.5 5.5 0 0 1-1.737-1.179c-.857-.828-1.631-1.743-2.597-2.46a12 12 0 0 0-.689-.47c-.985-.957.13-1.743.387-1.836.27-.098.094-.433-.778-.428-.872.003-1.67.295-2.687.685a3 3 0 0 1-.465.136 9.6 9.6 0 0 0-2.883-.101c-1.885.21-3.39 1.1-4.497 2.622C.082 8.776-.231 10.854.152 13.02c.403 2.284 1.568 4.175 3.36 5.653 1.857 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.132-.284 4.994-1.86.47.234.962.328 1.78.398.629.058 1.235-.031 1.705-.129.735-.155.684-.836.418-.961-2.155-1.004-1.682-.595-2.112-.926 1.095-1.295 2.768-3.598 3.284-6.733.05-.346.115-.834.108-1.114-.004-.171.035-.238.23-.257a4.2 4.2 0 0 0 1.545-.475c1.397-.763 1.96-2.016 2.093-3.517.02-.23-.004-.467-.247-.588M11.58 18.168c-2.088-1.642-3.101-2.183-3.52-2.16-.39.024-.32.472-.234.763.09.288.207.487.371.74.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.168-1.361-.801-2.5-1.86-3.301-3.306-.775-1.393-1.225-2.888-1.299-4.482-.02-.385.094-.522.477-.592a4.7 4.7 0 0 1 1.53-.038c2.131.311 3.946 1.264 5.467 2.774.868.86 1.525 1.887 2.202 2.89.72 1.066 1.494 2.082 2.48 2.915.348.291.626.513.892.677-.802.09-2.14.109-3.055-.615zm1.001-6.44a.306.306 0 0 1 .415-.287.3.3 0 0 1 .113.074.3.3 0 0 1 .086.214c0 .17-.136.307-.308.307a.303.303 0 0 1-.306-.307m3.11 1.596c-.2.081-.4.151-.591.16a1.25 1.25 0 0 1-.798-.254c-.274-.23-.47-.358-.551-.758a1.7 1.7 0 0 1 .015-.588c.07-.327-.007-.537-.238-.727-.188-.156-.426-.199-.689-.199a.6.6 0 0 1-.254-.078.253.253 0 0 1-.114-.358 1 1 0 0 1 .192-.21c.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.392.451.462.576.685.915.176.264.336.536.446.848.066.194-.02.353-.25.45"
        />
      </svg>
      <div class="shock-deepseek-name">DeepSeek-R1</div>
      <div class="shock-deepseek-sub">January 20, 2025</div>
    </div>

    <svg
      class="shock-branches"
      viewBox="0 0 130 250"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <marker id="shock-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#5786FE" />
        </marker>
      </defs>

      <g v-click="1">
        <path
          d="M 2 125 C 52 125, 56 60, 122 60"
          fill="none"
          stroke="#5786FE"
          stroke-width="2"
          vector-effect="non-scaling-stroke"
          marker-end="url(#shock-arrow-blue)"
        />
        <path
          d="M 2 125 C 52 125, 56 190, 122 190"
          fill="none"
          stroke="#5786FE"
          stroke-width="2"
          vector-effect="non-scaling-stroke"
          marker-end="url(#shock-arrow-blue)"
        />
      </g>
    </svg>

    <div class="shock-options">
      <div class="shock-option shock-open">
        <div class="shock-option-title">Leverage open-source AI models</div>
        <div class="shock-groups">
          <div class="shock-group shock-benefit">
            <div class="shock-group-title">Benefit</div>
            <div class="shock-group-text">Fast setup · Modifiable</div>
          </div>
          <div class="shock-group shock-cost">
            <div class="shock-group-title">Cost</div>
            <div class="shock-group-text">Lock-in risk</div>
          </div>
        </div>
      </div>
      <div class="shock-option shock-scratch">
        <div class="shock-option-title">Build Original Base AI model</div>
        <div class="shock-groups">
          <div class="shock-group shock-benefit">
            <div class="shock-group-title">Benefit</div>
            <div class="shock-group-text">Full control</div>
          </div>
          <div class="shock-group shock-cost">
            <div class="shock-group-title">Cost</div>
            <div class="shock-group-text">High effort</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shock-diagram {
  display: grid;
  grid-template-columns: 190px 56px 150px 130px 1fr;
  grid-template-rows: 1fr 1fr;
  height: 250px;
  align-items: stretch;
}

.shock-vendor {
  grid-column: 1;
  grid-row: 1 / span 2;
  align-self: center;
  padding: 16px 18px;
  background: #faf9f6;
  border: 1px solid #e5e2db;
  border-left: 3px solid #b08a3e;
  border-radius: 0 10px 10px 0;
}

.shock-vendor-text {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--ink);
}

.shock-vendor-sub {
  margin-top: 8px;
  font-family: var(--font-serif);
  font-size: 14px;
  line-height: 1.35;
  color: var(--ink-soft);
}

.shock-vendor-arrow {
  grid-column: 2;
  grid-row: 1 / span 2;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.shock-direct {
  grid-column: 2 / 5;
  grid-row: 1 / span 2;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.shock-deepseek {
  position: relative;
  grid-column: 3;
  grid-row: 1 / span 2;
  align-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 10px 10px;
  background: #ffffff;
  border: 1px solid #d6defc;
  border-left: 3px solid #5786fe;
  border-radius: 0 10px 10px 0;
  text-align: center;
}

.shock-badge {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 6px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--accent);
  color: #ffffff;
  font-family: var(--font-sans);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.4;
  text-transform: uppercase;
  white-space: nowrap;
}

.deepseek-whale {
  width: 44px;
  height: 44px;
  display: block;
}

.shock-deepseek-name {
  margin-top: 2px;
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--ink);
}

.shock-deepseek-sub {
  margin-top: 3px;
  font-size: 11.5px;
  line-height: 1.2;
  color: var(--muted);
}

.shock-branches {
  grid-column: 4;
  grid-row: 1 / span 2;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.shock-options {
  grid-column: 5;
  grid-row: 1 / span 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.shock-option {
  padding: 10px 14px 11px;
  background: #faf9f6;
  border: 1px solid var(--line);
  border-radius: 10px;
}

.shock-open {
  border-top: 2px solid #b08a3e;
}

.shock-scratch {
  border-top: 2px solid #b9b2a3;
}

.shock-option-title {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--ink);
}

.shock-groups {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 6px;
}

.shock-group-title {
  font-size: 12px;
  font-weight: 700;
  line-height: 1.25;
}

.shock-benefit .shock-group-title {
  color: #8a6a2a;
}

.shock-cost .shock-group-title {
  color: #b65b3c;
}

.shock-group-text {
  margin-top: 2px;
  font-size: 13.5px;
  line-height: 1.35;
  color: var(--ink-soft);
}
</style>

<script setup lang="ts">
import logo from '../assets/unsloth-logo.png'
import site from '../assets/unsloth-site.png'
</script>

<template>
  <div class="us-grid">
    <div class="us-left">
      <img class="us-logo" :src="logo" alt="Unsloth">
      <p class="us-intro">Helps companies train AI models faster, with less memory.</p>

      <div class="us-block">
        <div class="us-title">How it makes money</div>
        <div class="us-plan">
          <span class="us-plan-name">Free</span>
          <span class="us-plan-desc">open-source library + desktop app</span>
        </div>
        <div class="us-plan">
          <span class="us-plan-name">Pro</span>
          <span class="us-plan-desc">faster kernels, longer context, priority support</span>
        </div>
        <div class="us-plan">
          <span class="us-plan-name">Enterprise</span>
          <span class="us-plan-desc">30× faster training, multi-node, dedicated support</span>
        </div>
      </div>
    </div>

    <div class="us-right">
      <img class="us-site" :src="site" alt="Unsloth official website">
      <div class="us-caption">unsloth.ai</div>
    </div>
  </div>
</template>

<style scoped>
.us-grid {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 40px;
  align-items: center;
}

.us-logo {
  display: block;
  height: 34px;
  width: auto;
}

.us-intro {
  margin-top: 16px;
  font-family: var(--font-serif);
  font-size: 23px;
  line-height: 1.35;
  color: var(--ink);
}

.us-block {
  margin-top: 20px;
}

.us-title {
  font-family: var(--font-serif);
  font-size: 20px;
  font-weight: 600;
  color: var(--accent-strong);
}

.us-plan {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: 6px;
  font-family: var(--font-serif);
  font-size: 17px;
  line-height: 1.35;
  color: var(--ink-soft);
}

.us-plan-name {
  flex: 0 0 82px;
  font-weight: 600;
  color: var(--ink);
}

.us-plan-desc {
  color: var(--ink-soft);
}

.us-right {
  min-width: 0;
}

.us-site {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--line);
  border-radius: 10px;
}

.us-caption {
  margin-top: 6px;
  text-align: center;
  font-family: var(--font-serif);
  font-size: 13px;
  color: var(--muted);
}
</style>

<template>
  <div class="tf-list">
    <div class="tf-row">
      <div class="tf-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4.5 17a9 9 0 1 1 15 0" />
          <path d="M12 12.5l3.6-3.6" />
          <circle cx="12" cy="12.5" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div class="tf-name">Capability</div>
      <div class="tf-desc">Is an open-source AI model smart enough — relative to a closed frontier AI model?</div>
    </div>

    <div v-click class="tf-row">
      <div class="tf-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8.5 11V7.5a4 4 0 0 1 7.6-1.6" />
          <circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div class="tf-name">Openness</div>
      <div class="tf-desc">Does it grant permissive rights to use — without legal risk?</div>
    </div>

    <div v-click class="tf-row">
      <div class="tf-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
          <circle cx="9" cy="7" r="2.2" fill="#ffffff" />
          <circle cx="15" cy="12" r="2.2" fill="#ffffff" />
          <circle cx="11" cy="17" r="2.2" fill="#ffffff" />
        </svg>
      </div>
      <div class="tf-name">Modifiability</div>
      <div class="tf-desc">Can we modify its weights and build freely on top?</div>
    </div>
  </div>
</template>

<style scoped>
.tf-list {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.tf-row {
  display: grid;
  grid-template-columns: 68px 270px 1fr;
  gap: 28px;
  align-items: center;
}

.tf-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #f8f5ec;
  color: var(--accent-strong);
}

.tf-icon svg {
  width: 30px;
  height: 30px;
}

.tf-name {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 600;
  line-height: 1.12;
  color: var(--ink);
}

.tf-desc {
  font-family: var(--font-serif);
  font-size: 23px;
  line-height: 1.45;
  color: var(--ink-soft);
}
</style>

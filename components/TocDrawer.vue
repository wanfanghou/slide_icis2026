<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const nav = useNav()

const items = computed(() =>
  nav.slides.value.map((route) => {
    const fm = ((route.meta as any)?.slide?.frontmatter ?? {}) as Record<string, any>
    const title = route.no === 1
      ? String(fm.title ?? 'Title').split(' — ')[0]
      : (fm.heading ?? fm.title ?? `Slide ${route.no}`)
    return { no: route.no, title }
  }),
)

const current = computed(() => nav.currentSlideNo.value)

function go(no: number) {
  nav.go(no)
}
</script>

<template>
  <div class="toc-zone">
    <div class="toc-rail" aria-hidden="true" />
    <aside class="toc-drawer">
      <div class="toc-head">Contents</div>
      <ul class="toc-list">
        <li v-for="item in items" :key="item.no">
          <button
            type="button"
            class="toc-item"
            :class="{ active: item.no === current }"
            @click="go(item.no)"
          >
            <span class="toc-no">{{ String(item.no).padStart(2, '0') }}</span>
            <span class="toc-title">{{ item.title }}</span>
          </button>
        </li>
      </ul>
    </aside>
  </div>
</template>

<style scoped>
.toc-zone {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  width: 16px;
  z-index: 300;
}

.toc-rail {
  position: absolute;
  left: 0;
  top: 50%;
  width: 8px;
  height: 72px;
  transform: translateY(-50%);
  border-radius: 0 6px 6px 0;
  background: var(--accent-line);
  transition: background 0.25s ease, width 0.25s ease;
}

.toc-zone:hover .toc-rail {
  background: var(--accent);
  width: 10px;
}

.toc-drawer {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 300px;
  max-width: 80vw;
  padding: 26px 16px 24px;
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.97);
  border-right: 1px solid var(--line);
  box-shadow: 10px 0 30px rgba(0, 0, 0, 0.12);
  transform: translateX(-104%);
  transition: transform 0.3s cubic-bezier(0.22, 0.61, 0.36, 1);
  pointer-events: none;
}

.toc-zone:hover .toc-drawer {
  transform: translateX(0);
  pointer-events: auto;
}

.toc-head {
  margin-bottom: 12px;
  padding-left: 8px;
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 600;
  color: var(--accent-strong);
}

.toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.toc-item {
  display: flex;
  align-items: baseline;
  gap: 9px;
  width: 100%;
  padding: 7px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  text-align: left;
  cursor: pointer;
  font-family: var(--font-serif);
  font-size: 15px;
  line-height: 1.35;
  color: var(--ink-soft);
}

.toc-item:hover {
  background: #f8f5ec;
  color: var(--ink);
}

.toc-item.active {
  background: #f8f5ec;
  color: var(--accent-strong);
  font-weight: 600;
}

.toc-no {
  flex: 0 0 18px;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 500;
  color: var(--muted);
}

@media print {
  .toc-zone {
    display: none;
  }
}
</style>

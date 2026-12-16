<script setup lang="ts">
import nusLogo from '../assets/nus-logo.svg'
import njuLogo from '../assets/nju-logo.svg'
</script>

<template>
  <div class="school-strip">
    <img class="school-logo nus" :src="nusLogo" alt="National University of Singapore">
    <span class="school-sep" aria-hidden="true" />
    <img class="school-logo nju" :src="njuLogo" alt="Nanjing University">
  </div>
</template>

<style scoped>
.school-strip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin-top: 26px;
}

.school-logo {
  display: block;
  width: auto;
}

.school-logo.nus {
  height: 38px;
}

.school-logo.nju {
  height: 44px;
}

.school-sep {
  width: 1px;
  height: 30px;
  background: var(--line);
}
</style>

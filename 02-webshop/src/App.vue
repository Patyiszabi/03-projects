<script setup>
import { RouterView } from 'vue-router'
import MainNavigation from './components/MainNavigation.vue'
</script>

<template>
  <MainNavigation />
  <main class="page-content">
    <RouterView />
  </main>
</template>

<style scoped>
.page-content {
  width: min(1280px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 1.5rem 0 2rem;
}
</style>

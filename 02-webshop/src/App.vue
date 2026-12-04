<script setup>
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
  max-width: 1280px;
  margin: 0 auto;
  padding: 1.5rem 1rem 2rem;
}
</style>

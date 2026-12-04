<script setup>
defineProps({
  title: String,
})
</script>

<template>
  <h2 class="title">{{ title }}</h2>
</template>

<style scoped>
.title {
  margin: 0;
  font-size: 1.5rem;
}
</style>

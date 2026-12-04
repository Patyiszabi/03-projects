<script setup>
defineProps({
  description: String,
})
</script>

<template>
  <p class="description">{{ description }}</p>
</template>

<style scoped>
.description {
  margin: 1rem 0;
}
</style>

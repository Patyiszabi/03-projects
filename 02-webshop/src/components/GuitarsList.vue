<script setup>
import GuitarCard from './GuitarCard.vue'

defineProps({
  guitars: Array,
})
</script>

<template>
  <p v-if="guitars.length === 0">No guitars to show.</p>
  <ul v-else class="guitar-list">
    <li v-for="guitar in guitars" :key="guitar.id">
      <GuitarCard :guitar="guitar" />
    </li>
  </ul>
</template>

<style scoped>
.guitar-list {
  display: grid;
  gap: 2rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>

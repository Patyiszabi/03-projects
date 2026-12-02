<script setup>
import { onMounted } from 'vue'
import { useGuitarStore } from '../store/guitars.js'
import GuitarsList from '../components/GuitarsList.vue'

const { guitars, fetchGuitars } = useGuitarStore()

onMounted(fetchGuitars)
</script>

<template>
  <h1>Guitars</h1>
  <GuitarsList :guitars="guitars" />
</template>

<style scoped>
h1 {
  margin: 0 0 1.25rem;
  text-align: center;
  font-size: 2rem;
}
</style>

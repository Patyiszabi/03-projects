<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '../store/cart.js'

const { itemCount } = useCartStore()
</script>

<template>
  <nav class="main-navigation" aria-label="Main navigation">
    <RouterLink to="/">Guitars</RouterLink>
    <RouterLink to="/cart">
      Cart<span v-if="itemCount"> ({{ itemCount }})</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.main-navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 60px;
  padding: 0 1rem;
  background: #203343;
  font-size: 1.25rem;
  font-weight: 600;
}

.main-navigation a {
  color: #43c64b;
}
</style>

<script setup>
import { formatPrice } from '../utils/formatPrice.js'

defineProps({
  price: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <p class="price">{{ formatPrice(price) }}</p>
</template>

<style scoped>
.price {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}
</style>

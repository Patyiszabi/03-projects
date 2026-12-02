<script setup>
import { useCartStore } from '../store/cart.js'
import GuitarCard from './GuitarCard.vue'

defineProps({
  guitar: {
    type: Object,
    required: true,
  },
})

const { addToCart } = useCartStore()
</script>

<template>
  <li>
    <GuitarCard :guitar="guitar" @add-to-cart="addToCart" />
  </li>
</template>

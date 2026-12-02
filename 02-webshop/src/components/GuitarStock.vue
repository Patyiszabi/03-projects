<script setup>
defineProps({
  stock: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <p v-if="stock <= 0" class="stock out-of-stock">Out of stock</p>
  <p v-else-if="stock <= 2" class="stock low-stock">Last chance, only {{ stock }} left</p>
  <p v-else class="stock in-stock">In stock</p>
</template>

<style scoped>
.stock {
  margin: 0.5rem 0 0;
  font-weight: 700;
}

.out-of-stock {
  color: #c00;
}

.low-stock {
  color: #996500;
}

.in-stock {
  color: #087c0b;
}
</style>

<script setup>
defineProps({
  stock: Number,
})
</script>

<template>
  <p v-if="stock === 0" class="stock red">Out of stock</p>
  <p v-else-if="stock <= 2" class="stock orange">Last chance, only {{ stock }} left</p>
  <p v-else class="stock green">In stock</p>
</template>

<style scoped>
.stock {
  margin: 0.5rem 0 0;
  font-weight: 700;
}

.red {
  color: #c00;
}

.orange {
  color: #996500;
}

.green {
  color: #087c0b;
}
</style>

<script setup>
import { ref } from 'vue'

defineProps({
  stock: Number,
})

const emit = defineEmits(['add-to-cart'])

const quantity = ref(1)

function addToCart() {
  if (quantity.value >= 1) {
    emit('add-to-cart', quantity.value)
  }
  quantity.value = 1
}
</script>

<template>
  <div class="add-to-cart">
    <div class="quantity">
      <button :disabled="quantity <= 1" @click="quantity--">−</button>
      <input v-model.number="quantity" type="number" min="1" :max="stock" />
      <button :disabled="quantity >= stock" @click="quantity++">+</button>
    </div>
    <button class="add-btn" @click="addToCart">Add to cart</button>
  </div>
</template>

<style scoped>
.add-to-cart {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.quantity {
  display: flex;
  border: 1px solid #d5ded8;
  border-radius: 4px;
  overflow: hidden;
}

button {
  border: none;
  background: #fff;
  color: #155d36;
  font: inherit;
  cursor: pointer;
}

button:hover:not(:disabled) {
  background: #eef6f0;
}

button:disabled {
  color: #aab5ae;
  cursor: not-allowed;
}

.quantity button {
  width: 2rem;
}

input {
  width: 3rem;
  border: none;
  border-left: 1px solid #d5ded8;
  border-right: 1px solid #d5ded8;
  text-align: center;
  font: inherit;
}

.add-btn {
  border: 1px solid #d5ded8;
  border-radius: 4px;
  padding: 0.375rem 0.75rem;
}
</style>

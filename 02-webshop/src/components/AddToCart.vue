<script setup>
import { ref } from 'vue'

const props = defineProps({
  stock: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['add-to-cart'])

const quantity = ref(1)

function clamp(value) {
  const qty = Math.floor(Number(value))
  if (!qty || qty < 1) return 1
  return Math.min(qty, props.stock)
}

function decrease() {
  quantity.value = clamp(quantity.value - 1)
}

function increase() {
  quantity.value = clamp(quantity.value + 1)
}

function onChange() {
  quantity.value = clamp(quantity.value)
}

function addToCart() {
  emit('add-to-cart', clamp(quantity.value))
  quantity.value = 1
}
</script>

<template>
  <div class="add-to-cart">
    <div class="quantity">
      <button
        type="button"
        class="qty-btn"
        aria-label="Decrease quantity"
        :disabled="quantity <= 1"
        @click="decrease"
      >
        −
      </button>
      <input
        v-model.number="quantity"
        type="number"
        min="1"
        :max="stock"
        class="qty-input"
        aria-label="Quantity"
        @change="onChange"
      />
      <button
        type="button"
        class="qty-btn"
        aria-label="Increase quantity"
        :disabled="quantity >= stock"
        @click="increase"
      >
        +
      </button>
    </div>
    <button
      type="button"
      class="add-btn"
      :aria-label="`Add to cart: ${title}`"
      @click="addToCart"
    >
      Add to cart
    </button>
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
  align-items: stretch;
  border: 1px solid #d5ded8;
  border-radius: 4px;
  overflow: hidden;
}

.qty-btn {
  width: 2rem;
  border: none;
  background: #fff;
  color: #155d36;
  font: inherit;
  font-size: 1.1rem;
  cursor: pointer;
}

.qty-btn:hover:not(:disabled) {
  background: #eef6f0;
}

.qty-btn:disabled {
  color: #aab5ae;
  cursor: not-allowed;
}

.qty-input {
  width: 3rem;
  border: none;
  border-left: 1px solid #d5ded8;
  border-right: 1px solid #d5ded8;
  text-align: center;
  font: inherit;
  -moz-appearance: textfield;
  appearance: textfield;
}

.qty-input::-webkit-outer-spin-button,
.qty-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.add-btn {
  border: 1px solid #d5ded8;
  border-radius: 4px;
  background: #fff;
  color: #155d36;
  padding: 0.375rem 0.75rem;
  font: inherit;
  cursor: pointer;
}

.add-btn:hover {
  background: #eef6f0;
}
</style>

<script setup>
import GuitarDescr from './GuitarDescr.vue'
import GuitarImage from './GuitarImage.vue'
import GuitarPrice from './GuitarPrice.vue'
import GuitarStock from './GuitarStock.vue'
import GuitarTitle from './GuitarTitle.vue'

defineProps({
  guitar: {
    type: Object,
    required: true,
  },
})

defineEmits(['add-to-cart'])
</script>

<template>
  <article class="guitar-card">
    <GuitarImage :title="guitar.title" class="guitar-photo" />
    <div>
      <GuitarTitle :title="guitar.title" class="guitar-title" />
      <GuitarDescr :description="guitar.description" class="guitar-description" />
      <GuitarPrice :price="guitar.price" />
      <GuitarStock :stock="guitar.stock" />
    </div>
    <button
      v-if="guitar.stock > 0"
      type="button"
      class="add-to-cart"
      :aria-label="`Add to cart: ${guitar.title}`"
      @click="$emit('add-to-cart', guitar)"
    >
      Add to cart
    </button>
  </article>
</template>

<style scoped>
.guitar-card {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  grid-template-rows: 1fr auto;
  column-gap: 44px;
  align-items: start;
  padding: 1rem;
  background: #fff;
  box-shadow: 2px 2px 9px rgb(0 0 0 / 14%);
}

.guitar-photo {
  grid-row: span 2;
}

.guitar-title {
  margin: 0;
  font-size: 1.5rem;
}

.guitar-description {
  margin: 1rem 0;
}

.add-to-cart {
  grid-column: 2;
  justify-self: end;
  margin-top: 0.5rem;
  border: 1px solid #d5ded8;
  border-radius: 4px;
  background: #fff;
  color: #155d36;
  padding: 0.375rem 0.75rem;
  font: inherit;
  cursor: pointer;
}

.add-to-cart:hover {
  background: #eef6f0;
}

@media (max-width: 600px) {
  .guitar-card {
    grid-template-columns: 56px minmax(0, 1fr);
    column-gap: 0.75rem;
  }

  .guitar-title {
    font-size: 1.25rem;
  }
}
</style>

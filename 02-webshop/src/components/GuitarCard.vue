<script setup>
import AddToCart from './AddToCart.vue'
import GuitarDescr from './GuitarDescr.vue'
import GuitarImage from './GuitarImage.vue'
import GuitarPrice from './GuitarPrice.vue'
import GuitarStock from './GuitarStock.vue'
import GuitarTitle from './GuitarTitle.vue'
import { useCartStore } from '../store/cart.js'

const props = defineProps({
  guitar: Object,
})

const { addToCart } = useCartStore()

function onAddToCart(quantity) {
  addToCart(props.guitar, quantity)
}
</script>

<template>
  <article class="guitar-card">
    <GuitarImage :title="guitar.title" class="guitar-photo" />
    <div>
      <GuitarTitle :title="guitar.title" />
      <GuitarDescr :description="guitar.description" />
      <GuitarPrice :price="guitar.price" />
      <GuitarStock :stock="guitar.stock" />
    </div>
    <AddToCart
      v-if="guitar.stock > 0"
      class="add-to-cart"
      :stock="guitar.stock"
      @add-to-cart="onAddToCart"
    />
  </article>
</template>

<style scoped>
.guitar-card {
  display: grid;
  grid-template-columns: 84px 1fr;
  column-gap: 44px;
  padding: 1rem;
  background: #fff;
  box-shadow: 2px 2px 9px rgb(0 0 0 / 14%);
}

.guitar-photo {
  grid-row: span 2;
}

.add-to-cart {
  grid-column: 2;
  justify-self: end;
  margin-top: 0.5rem;
}

@media (max-width: 600px) {
  .guitar-card {
    grid-template-columns: 56px 1fr;
    column-gap: 0.75rem;
  }
}
</style>

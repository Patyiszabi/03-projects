<script setup>
import { useCartStore } from '../store/cart.js'
import { formatPrice } from '../utils/formatPrice.js'

const { items, itemCount, totalPrice, setQuantity, removeFromCart, clearCart } = useCartStore()
</script>

<template>
  <h1>Cart</h1>

  <div v-if="items.length === 0">
    <p>Your cart is empty.</p>
    <RouterLink to="/">Browse guitars</RouterLink>
  </div>

  <div v-else>
    <table class="cart-table">
      <thead>
        <tr>
          <th>Product</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Subtotal</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.title }}</td>
          <td>{{ formatPrice(item.price) }}</td>
          <td>
            <button @click="setQuantity(item.id, item.quantity - 1)">−</button>
            <input
              type="number"
              :value="item.quantity"
              @change="setQuantity(item.id, Number($event.target.value))"
            />
            <button
              :disabled="item.quantity >= item.stock"
              @click="setQuantity(item.id, item.quantity + 1)"
            >
              +
            </button>
          </td>
          <td>{{ formatPrice(item.price * item.quantity) }}</td>
          <td>
            <button class="red" @click="removeFromCart(item.id)">Remove</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="summary">
      <p>Items: <strong>{{ itemCount }}</strong></p>
      <p class="total">Total: <strong>{{ formatPrice(totalPrice) }}</strong></p>
      <button class="red" @click="clearCart">Clear cart</button>
    </div>
  </div>
</template>

<style scoped>
.cart-table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 0.75rem;
  border-bottom: 1px solid #ddd;
  text-align: left;
}

input {
  width: 3.5rem;
  margin: 0 0.25rem;
  text-align: center;
}

.summary {
  margin-top: 1.5rem;
  text-align: right;
}

.total {
  font-size: 1.25rem;
}

.red {
  color: #b00020;
}
</style>

import { ref, computed, watch } from 'vue'
import { useToast } from 'vue-toastification'

const toast = useToast()

const items = ref(JSON.parse(localStorage.getItem('webshop-cart')) || [])

watch(
  items,
  () => {
    localStorage.setItem('webshop-cart', JSON.stringify(items.value))
  },
  { deep: true },
)

const itemCount = computed(() => {
  let count = 0
  for (const item of items.value) {
    count += item.quantity
  }
  return count
})

const totalPrice = computed(() => {
  let total = 0
  for (const item of items.value) {
    total += item.price * item.quantity
  }
  return total
})

function findItem(id) {
  return items.value.find((item) => item.id === id)
}

function addToCart(guitar, quantity) {
  const item = findItem(guitar.id)
  const inCart = item ? item.quantity : 0

  if (inCart + quantity > guitar.stock) {
    toast.warning(`Only ${guitar.stock} in stock`)
    return
  }

  if (item) {
    item.quantity += quantity
  } else {
    items.value.push({
      id: guitar.id,
      title: guitar.title,
      price: guitar.price,
      stock: guitar.stock,
      quantity: quantity,
    })
  }

  toast.success(`${quantity} × ${guitar.title} added to cart`)
}

function setQuantity(id, quantity) {
  const item = findItem(id)

  if (quantity < 1) {
    removeFromCart(id)
  } else {
    item.quantity = Math.min(quantity, item.stock)
  }
}

function removeFromCart(id) {
  items.value = items.value.filter((item) => item.id !== id)
}

function clearCart() {
  items.value = []
}

export function useCartStore() {
  return { items, itemCount, totalPrice, addToCart, setQuantity, removeFromCart, clearCart }
}

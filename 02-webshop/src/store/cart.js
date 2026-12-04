import { ref, computed, watch } from 'vue';
import { useToast } from 'vue-toastification';

const STORAGE_KEY = 'webshop-cart';

function loadCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    } catch {
        return [];
    }
}

// Each item: { id, title, price, stock, quantity }
const items = ref(loadCart());

watch(items, (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
}, { deep: true });

const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));
const totalPrice = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0));

const toast = useToast();

export function useCartStore() {
    function addToCart(guitar, quantity = 1) {
        if (guitar.stock <= 0) {
            toast.error(`${guitar.title} is out of stock`);
            return;
        }
        const qty = Math.max(1, Math.floor(Number(quantity)) || 1);
        const existing = items.value.find((item) => item.id === guitar.id);
        const current = existing ? existing.quantity : 0;
        if (current + qty > guitar.stock) {
            toast.warning(`Only ${guitar.stock} in stock`);
            return;
        }
        if (existing) {
            existing.quantity += qty;
        } else {
            items.value.push({
                id: guitar.id,
                title: guitar.title,
                price: guitar.price,
                stock: guitar.stock,
                quantity: qty,
            });
        }
        toast.success(`${qty} × ${guitar.title} added to cart`);
    }

    function setQuantity(id, quantity) {
        const item = items.value.find((item) => item.id === id);
        if (!item) return;
        const qty = Math.floor(Number(quantity));
        if (!qty || qty < 1) {
            removeFromCart(id);
            return;
        }
        item.quantity = Math.min(qty, item.stock);
    }

    function removeFromCart(id) {
        items.value = items.value.filter((item) => item.id !== id);
    }

    function clearCart() {
        items.value = [];
    }

    return { items, itemCount, totalPrice, addToCart, setQuantity, removeFromCart, clearCart };
}

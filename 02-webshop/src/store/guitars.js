import { ref } from 'vue'
import { useToast } from 'vue-toastification'

const toast = useToast()

const guitars = ref([])

async function fetchGuitars() {
  try {
    const response = await fetch('http://localhost:3001/guitars')
    guitars.value = await response.json()
  } catch {
    toast.error('Failed to load guitars')
  }
}

export function useGuitarStore() {
  return { guitars, fetchGuitars }
}

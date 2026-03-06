// random.js
import { ref } from 'vue'

export function useRandom() {
  const data = ref(null)
  const error = ref(null)

  setTimeout(() => {
    const random = Math.random() * 10
    if (random > 5) {
      data.value = random
    } else {
      error.value = random
    }
  }, 2000)

  return { data, error }
}
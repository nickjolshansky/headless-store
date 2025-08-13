<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-semibold">Checkout</h1>
    <p class="text-gray-600">You’ll be redirected to Stripe to complete payment.</p>
    <button class="btn" :disabled="loading || !items.length" @click="go">
      {{ loading ? 'Redirecting…' : 'Proceed to Stripe' }}
    </button>
    <p v-if="error" class="text-red-600">{{ error }}</p>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCart } from '../../stores/cart'

const cart = useCart()
const items = computed(() => cart.items)
const loading = ref(false)
const error = ref<string | null>(null)
async function go() {
  try {
    loading.value = true
    error.value = null
    const res = await $fetch<{ id: string; url: string }>('/api/checkout', {
      method: 'POST',
      body: {
        items: items.value.map((i) => ({
          name: i.title,
          price: i.price,
          qty: i.qty
        })),
      },
    })
    window.location.href = res.url 
  } catch (e: any) {
    error.value = e?.data?.message || e?.message || 'Checkout failed'
  } finally {
    loading.value = false
  }
}

</script>

<style scoped>
.btn {
  @apply rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50;
}
</style>
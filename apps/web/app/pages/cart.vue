<template>
  <section>
    <h1 class="text-2xl font-semibold mb-4">Your Cart</h1>
    <div v-if="!items.length" class="text-gray-600">Cart is empty.</div>
    <div v-else class="space-y-4">
      <div v-for="it in items" :key="it.id" class="flex items-center gap-4 border rounded-lg p-3 bg-white">
        <img v-if="it.imageUrl" :src="it.imageUrl" alt="" class="h-16 w-16 object-cover rounded" />
        <div class="flex-1">
          <div class="font-medium">{{ it.title }}</div>
          <div class="text-sm text-gray-600">${{ it.price.toFixed(2) }}</div>
        </div>
        <input type="number" min="1" class="w-20" :value="it.qty" @input="updateQty(it.id, ($event.target as HTMLInputElement).value)" />
        <button class="text-red-600 hover:underline" @click="remove(it.id)">Remove</button>
      </div>
      <div class="flex items-center justify-between border-t pt-4">
        <div class="text-lg">Total: <span class="font-semibold">${{ total.toFixed(2) }}</span></div>
        <NuxtLink to="/checkout" class="btn">Checkout</NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCart } from '../../stores/cart'

const cart = useCart()
const items = computed(() => cart.items)
const total = computed(() => cart.total)
function updateQty(id: number, v: string) {
  const n = Number(v)
  if (Number.isFinite(n) && n > 0) cart.setQty(id, n)
}
function remove(id: number) { cart.remove(id) }
</script>

<style scoped>
.btn {
  @apply rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500;
}
</style>
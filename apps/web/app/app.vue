<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <header class="border-b bg-white">
      <div class="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <NuxtLink to="/" class="font-semibold text-lg">Mini Store</NuxtLink>
        <nav class="flex items-center gap-4">
          <NuxtLink to="/products" class="hover:underline">Products</NuxtLink>
          <NuxtLink to="/cart" class="relative hover:underline">
            Cart
            <span v-if="count" class="ml-1 inline-flex items-center justify-center rounded-full bg-indigo-600 px-2 py-0.5 text-xs text-white">
              {{ count }}
            </span>
          </NuxtLink>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-6xl px-4 py-6">
      <NuxtPage />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useCart } from "../stores/cart"
const cart = useCart()
const count = computed(() => cart.count)
</script>
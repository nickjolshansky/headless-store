<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-8 px-2">
    <article
      v-for="p in products"
      :key="p.id"
      class="group rounded-2xl border border-gray-200 bg-gray-200 shadow-[0_6px_12px_rgba(0,0,0,0.15)] shadow-black overflow-hidden transition-all duration-300 hover:shadow-[0_6px_24px_6px_rgba(0,0,0,0.5)] hover:border-indigo-400 hover:scale-[1.025] focus-within:shadow-lg focus-within:border-indigo-400"
    >
      <NuxtLink
        :to="`/products/${p.slug}`"
        class="block"
      >
        <NuxtImg
          v-if="img(p)"
          :src="img(p)"
          :alt="alt(p)"
          class="h-52 w-full object-contain bg-gradient-to-tr from-indigo-50 to-white group-hover:scale-105 transition-transform duration-300"
        />
        <div class="p-5">
          <h2 class="font-semibold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors duration-200 truncate">
            {{ p.title }}
          </h2>
          <p class="mt-2 text-indigo-700 text-xl font-bold">${{ p.price.toFixed(2) }}</p>
        </div>
      </NuxtLink>
      <div class="p-5 pt-0">
        <button
          class="w-full py-2 px-4 rounded-lg bg-indigo-600 text-white font-semibold shadow-sm hover:bg-indigo-700 focus:bg-indigo-700 active:bg-indigo-800 transition-colors duration-200 ring-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400"
          @click="addToCart(p)"
        >
          <span class="inline-flex items-center gap-2">
            Add to cart
          </span>
        </button>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from '#app';
import { useCart } from '../stores/cart';

const props = defineProps<{ products: any[] }>()
const cart = useCart()
const config = useRuntimeConfig()

function img(p: any) {
  const url = p.image?.url
  if (!url) return null
  return url.startsWith('http') ? url : `${config.public.strapiBaseUrl}${url}`
}
function alt(p: any) {
  return p.image?.alternativeText || p.title
}
function addToCart(p: any) {
  cart.add({
    id: p.id,
    title: p.title,
    price: p.price,
    qty: 1,
    imageUrl: img(p) || undefined,
  })
}
</script>
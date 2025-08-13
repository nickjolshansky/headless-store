<template>
  <div v-if="product" class="grid md:grid-cols-2 gap-8">
    <NuxtImg
      v-if="product && img(product)"
      :src="img(product)"
      :alt="alt(product)"
    />

    <div>
      <h1 class="text-2xl font-semibold">{{ product.title }}</h1>
      <p class="mt-2 text-xl">${{ product.price.toFixed(2) }}</p>
      <div class="prose mt-4" v-html="getDescriptionHtml(product)"></div>
      <div class="mt-6 flex items-center gap-3">
        <input v-model.number="qty" type="number" min="1" class="w-20" />
        <button class="btn" @click="add()">Add to cart</button>
      </div>
    </div>
  </div>
  <div v-else>Product not found.</div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import type { Product } from '../../../types/product'
import { fetchProductBySlug } from '../../../composables/useProduct'
import { useCart } from '../../../stores/cart'
import { ref } from 'vue'
import { navigateTo, useRuntimeConfig } from '#app'


const route = useRoute()
const slug = route.params.slug as string
const product = await fetchProductBySlug(slug) as Product | null
const cart = useCart()
const qty = ref(1)
const config = useRuntimeConfig()



function img(p?: Product | null) {
  if (!p) return undefined
  const url = p.image?.url
  if (!url) return undefined
  return url.startsWith('http') ? url : `${config.public.strapiBaseUrl}${url}`
}

function alt(p?: Product | null) {
  if (!p) return ''
  return p.image?.alternativeText || p.title
}

function add() {
  if (!product) return
  cart.add({
    id: product.id,
    title: product.title,
    price: product.price,
    qty: qty.value,
    imageUrl: img(product) || undefined,
  })
  //navigateTo('/cart')
}

function getDescriptionHtml(p?: Product | null): string {
  if (!p || !p.description) return ''
  if (typeof p.description === 'string') return p.description
  if (Array.isArray(p.description) && p.description[0]) {
    const block = p.description[0]
    if (block.children && Array.isArray(block.children) && block.children[0]?.text) {
      return block.children[0].text
    }
    if (block.text) return block.text
  }
  return ''
}
</script>

<style scoped>
.btn {
  @apply rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500;
}
</style>
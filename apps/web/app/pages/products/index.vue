<template>
  <section class="space-y-6">
    <h1 class="text-2xl font-semibold">Featured Products</h1>
    <ProductGrid :products="products?.data || []" />
  </section>
</template>


<script setup lang="ts">
import { useAsyncData } from '#app';
import { fetchProducts } from '../../../composables/useProduct';
import ProductGrid from '../../../components/ProductGrid.vue'

const { data: products } = await useAsyncData('products', () => fetchProducts())
console.log('Fetched products:', products)
</script>
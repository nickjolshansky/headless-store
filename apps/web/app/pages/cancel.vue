<template>
  <div class="space-y-4">
    <h1 class="text-2xl font-semibold">Payment {{ success ? 'Successful' : 'Canceled' }}</h1>
    <p v-if="success">Thanks! Your order has been placed in test mode.</p>
    <p v-else>Payment canceled. Your cart is preserved.</p>
    <NuxtLink to="/products" class="text-indigo-600 hover:underline">Back to products</NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useCart } from '../../stores/cart';

const route = useRoute()
const success = route.path.includes('success')
if (success) useCart().clear()
</script>
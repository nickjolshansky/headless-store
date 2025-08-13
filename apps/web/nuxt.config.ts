
import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss', '@nuxt/image'],
  typescript: {
    typeCheck: true,
    strict: true,
  },
  runtimeConfig: {
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    public: {
      baseUrl: process.env.PUBLIC_BASE_URL || 'http://localhost:3000',
      strapiBaseUrl: process.env.STRAPI_BASE_URL || 'http://localhost:1337',
      stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
    },
  },
})
import { defineNuxtPlugin } from "nuxt/app"
import { useCart } from "../stores/cart"

export default defineNuxtPlugin(() => {
  const cart = useCart()
  const saved = localStorage.getItem('cart:v1')
  if (saved) cart.$patch(JSON.parse(saved))
  cart.$subscribe((_mutation, state) => {
    localStorage.setItem('cart:v1', JSON.stringify(state))
  })
})
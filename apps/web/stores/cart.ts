
import { defineStore } from 'pinia'

export type CartItem = {
  id: number
  title: string
  price: number
  qty: number
  imageUrl?: string
}

export const useCart = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),
  getters: {
    count: (s) => s.items.reduce((n, i) => n + i.qty, 0),
    total: (s) => s.items.reduce((n, i) => n + i.price * i.qty, 0),
  },
  actions: {
    add(item: CartItem) {
      const existing = this.items.find((i) => i.id === item.id)
      if (existing) existing.qty += item.qty
      else this.items.push({ ...item })
    },
    setQty(id: number, qty: number) {
      const it = this.items.find((i) => i.id === id)
      if (!it) return
      it.qty = Math.max(1, qty)
    },
    remove(id: number) {
      this.items = this.items.filter((i) => i.id !== id)
    },
    clear() {
      this.items = []
    },
  },
})
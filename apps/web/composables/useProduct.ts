import type { Product, StrapiList, StrapiSingle } from '../types/product'
import { useStrapiUrl } from './useStrapi'

export async function fetchProducts() {
  const url = useStrapiUrl('/api/products?populate=image&sort=title')
  return await $fetch<StrapiList<Product>>(url, { method: 'GET' })
}

export async function fetchProductBySlug(slug: string) {
  const url = useStrapiUrl(`/api/products?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=image`)
  const res = await $fetch<StrapiList<Product>>(url)
  console.log(res.data);
  return res.data[0] ?? null
}
export type Product = {
  id: number
  title: string
  slug: string
  price: number
  description?: object
  stock?: number
  tags?: string[]
  image?: {
    url: string
    alternativeText?: string
  }
}
export type StrapiList<T> = {
  data: T[]
  meta: any
}
export type StrapiSingle<T> = {
  data: T | null
  meta: any
}
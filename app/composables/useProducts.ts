import type { CatalogProduct } from '~/components/molecules/ProductCard.vue'

export interface ProductColorVariant {
  name: string
  hex: string
  image: string
}

export interface ApiProduct extends CatalogProduct {
  brand: string
  tag?: string
  code: string
  modelInfo: string
  description: string
  materialOuter: string
  materialLining: string
  sizes: string[]
  gallery: string[]
  colorVariants: ProductColorVariant[]
  rating: number
  inStock: boolean
}

export interface ProductMeta {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ProductsResponse {
  success?: boolean
  data: ApiProduct[]
  meta?: ProductMeta
  total?: number
  page?: number
  limit?: number
}

const API_BASE = 'http://localhost:3001/api'

export function useProducts() {
  async function fetchProducts(params: {
    category?: string
    brand?: string
    q?: string
    sort?: string
    page?: number
    limit?: number
  } = {}) {
    const query = new URLSearchParams()
    if (params.category) query.set('category', params.category)
    if (params.brand) query.set('brand', params.brand)
    if (params.q) query.set('q', params.q)
    if (params.sort) query.set('sort', params.sort)
    if (params.page) query.set('page', String(params.page))
    if (params.limit) query.set('limit', String(params.limit))

    const url = `${API_BASE}/products${query.toString() ? `?${query.toString()}` : ''}`
    return await $fetch<ProductsResponse>(url)
  }

  async function fetchProductBySlug(slug: string) {
    const res = await $fetch<{ data: ApiProduct }>(`${API_BASE}/products/${slug}`)
    return res.data
  }

  async function fetchCategories() {
    const res = await $fetch<{ data: { id: number; slug: string; name: string; description: string }[] }>(`${API_BASE}/categories`)
    return res.data
  }

  return {
    fetchProducts,
    fetchProductBySlug,
    fetchCategories
  }
}
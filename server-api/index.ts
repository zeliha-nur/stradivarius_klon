import express, { type Request, type Response } from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'

interface Product {
  id: number
  slug: string
  title: string
  price: number
  oldPrice?: number
  badge?: string
  image: string
  category: string
  brand: string
  tag?: string
  code: string
  modelInfo: string
  description: string
  materialOuter: string
  materialLining: string
  sizes: string[]
  gallery: string[]
  colors: string[]
  colorVariants: { name: string; hex: string; image: string }[]
  rating: number
  inStock: boolean
}

const dataDir = path.join(process.cwd(), 'server-api', 'data')
const readJson = <T>(file: string): T =>
  JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf-8')) as T

const app = express()
app.use(cors())
app.use(express.json())

// 1. Sağlık kontrolü
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ success: true, status: 'ok', service: 'stradivarius-clone-api' })
})

// 2. Ürün listesi (filtre + sıralama + sayfalama)
app.get('/api/products', (req: Request, res: Response) => {
  let items = readJson<Product[]>('products.json')
  const { category, brand, q, badge, minPrice, maxPrice, sort, page = '1', limit = '20' } = req.query

  if (typeof category === 'string' && category.trim()) {
    const catSlug = category.toLocaleLowerCase('tr-TR').trim()
    items = items.filter((p) => p.category.toLocaleLowerCase('tr-TR') === catSlug)
  }
  if (typeof brand === 'string' && brand.trim()) {
    items = items.filter((p) => p.brand === brand.trim())
  }
  if (typeof badge === 'string' && badge.trim()) {
    items = items.filter((p) => p.badge === badge.trim())
  }
  if (typeof q === 'string' && q.trim()) {
    const query = q.toLocaleLowerCase('tr-TR').trim()
    items = items.filter(
      (p) => p.title.toLocaleLowerCase('tr-TR').includes(query) || p.category.toLocaleLowerCase('tr-TR').includes(query)
    )
  }
  if (typeof minPrice === 'string' && !Number.isNaN(Number(minPrice))) items = items.filter((p) => p.price >= Number(minPrice))
  if (typeof maxPrice === 'string' && !Number.isNaN(Number(maxPrice))) items = items.filter((p) => p.price <= Number(maxPrice))

  if (sort === 'price_asc') items.sort((a, b) => a.price - b.price)
  else if (sort === 'price_desc') items.sort((a, b) => b.price - a.price)
  else if (sort === 'rating') items.sort((a, b) => b.rating - a.rating)

  const pageNum = Math.max(1, Number(page) || 1)
  const limitNum = Math.max(1, Math.min(100, Number(limit) || 20))
  const total = items.length
  const start = (pageNum - 1) * limitNum
  const data = items.slice(start, start + limitNum)

  res.json({
    success: true,
    data,
    meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) }
  })
})

// 3. Öne çıkan ürünler
app.get('/api/products/featured', (_req: Request, res: Response) => {
  const items = readJson<Product[]>('products.json').slice(0, 8)
  res.json({ success: true, data: items })
})

// 4. Ürün detay (slug ile)
app.get('/api/products/:slug', (req: Request, res: Response) => {
  const items = readJson<Product[]>('products.json')
  const product = items.find((p) => p.slug === req.params.slug)
  if (!product) {
    res.status(404).json({ success: false, error: 'Ürün bulunamadı' })
    return
  }
  res.json({ success: true, data: product })
})

// 5. Benzer ürünler
app.get('/api/products/:slug/related', (req: Request, res: Response) => {
  const items = readJson<Product[]>('products.json')
  const product = items.find((p) => p.slug === req.params.slug)
  if (!product) {
    res.status(404).json({ success: false, error: 'Ürün bulunamadı' })
    return
  }
  const related = items.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 8)
  res.json({ success: true, data: related })
})

// 6. Kategoriler
app.get('/api/categories', (_req: Request, res: Response) => {
  res.json({ success: true, data: readJson('categories.json') })
})

// 7. Kategoriye göre ürünler
app.get('/api/categories/:slug/products', (req: Request, res: Response) => {
  let items = readJson<Product[]>('products.json').filter((p) => p.category === req.params.slug)
  const { sort, page = '1', limit = '16' } = req.query

  if (sort === 'price_asc') items.sort((a, b) => a.price - b.price)
  else if (sort === 'price_desc') items.sort((a, b) => b.price - a.price)

  const pageNum = Math.max(1, Number(page) || 1)
  const limitNum = Math.max(1, Math.min(100, Number(limit) || 16))
  const total = items.length
  const start = (pageNum - 1) * limitNum
  res.json({
    success: true,
    data: items.slice(start, start + limitNum),
    meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) }
  })
})

// 8. Markalar
app.get('/api/brands', (_req: Request, res: Response) => {
  res.json({ success: true, data: readJson('brands.json') })
})

// 9. Marka ürünleri
app.get('/api/brands/:slug/products', (req: Request, res: Response) => {
  const items = readJson<Product[]>('products.json').filter((p) => p.brand === req.params.slug)
  res.json({ success: true, data: items, meta: { total: items.length } })
})

// 10. Kampanyalar
app.get('/api/campaigns', (_req: Request, res: Response) => {
  res.json({ success: true, data: readJson('campaigns.json') })
})

// 11. Bannerlar
app.get('/api/banners', (_req: Request, res: Response) => {
  res.json({ success: true, data: readJson('banners.json') })
})

// 12. Arama önerileri
app.get('/api/search/suggestions', (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q.toLocaleLowerCase('tr-TR').trim() : ''
  const items = readJson<Product[]>('products.json')
  const matched = q ? items.filter((p) => p.title.toLocaleLowerCase('tr-TR').includes(q)) : items.slice(0, 6)
  const uniqueTitles = [...new Set(matched.map((p) => p.title))].slice(0, 6)
  res.json({ success: true, data: uniqueTitles })
})

const PORT = Number(process.env.API_PORT) || 3001
app.listen(PORT, () => {
  console.log(`Express API http://localhost:${PORT} adresinde çalışıyor`)
})
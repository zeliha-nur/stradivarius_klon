import express, { type Request, type Response } from 'express'
import cors from 'cors'
import fs from 'node:fs'
import path from 'node:path'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

const dataDir = path.join(process.cwd(), 'server-api', 'data')

function readJson<T>(filename: string): T[] {
  const filePath = path.join(dataDir, filename)
  if (!fs.existsSync(filePath)) return []
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T[]
}

// 1. Sağlık kontrolü
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ success: true, data: { status: 'ok' } })
})

// 2. Ürün listesi (filtreleme, arama, sıralama, sayfalama destekli)
app.get('/api/products', (req: Request, res: Response) => {
  let products = readJson<any>('products.json')
  const { category, brand, q, sort, page = '1', limit = '12' } = req.query

  if (typeof category === 'string' && category) {
    products = products.filter(p => p.categorySlug === category)
  }
  if (typeof brand === 'string' && brand) {
    products = products.filter(p => p.brandSlug === brand)
  }
  if (typeof q === 'string' && q) {
    const query = q.toLowerCase()
    products = products.filter(p => p.title.toLowerCase().includes(query))
  }

  if (sort === 'price_asc') {
    products.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price))
  } else if (sort === 'price_desc') {
    products.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price))
  } else if (sort === 'rating') {
    products.sort((a, b) => b.rating - a.rating)
  }

  const total = products.length
  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.max(1, Number(limit))
  const start = (pageNum - 1) * limitNum
  const paginated = products.slice(start, start + limitNum)

  res.json({ success: true, data: paginated, total, page: pageNum, limit: limitNum })
})

// 3. Ürün detay
app.get('/api/products/:id', (req: Request, res: Response) => {
  const products = readJson<any>('products.json')
  const product = products.find(p => p.id === req.params.id || p.slug === req.params.id)
  if (!product) {
    res.status(404).json({ success: false, message: 'Ürün bulunamadı' })
    return
  }
  res.json({ success: true, data: product })
})

// 4. Kategoriler
app.get('/api/categories', (_req: Request, res: Response) => {
  res.json({ success: true, data: readJson('categories.json') })
})

app.listen(PORT, () => {
  console.log(`Express API http://localhost:${PORT} adresinde çalışıyor`)
})
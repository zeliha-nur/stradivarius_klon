import fs from 'node:fs'
import path from 'node:path'

const dataDir = path.join(process.cwd(), 'server-api', 'data')
fs.mkdirSync(dataDir, { recursive: true })

const categories = [
  { id: 1, slug: 'jean', name: 'Jean', description: 'Yeni sezon denim pantolonlar' },
  { id: 2, slug: 'pantolon', name: 'Pantolon', description: 'Klasik ve rahat kesim pantolonlar' },
  { id: 3, slug: 'elbise', name: 'Elbise', description: 'Günlük ve gece elbiseleri' },
  { id: 4, slug: 'ceket', name: 'Ceket', description: 'Blazer, bomber ve suni kürk ceketler' },
  { id: 5, slug: 'tisort', name: 'Tişört', description: 'Basic ve baskılı üstler' },
  { id: 6, slug: 'triko', name: 'Triko & Kazak', description: 'Yumuşak dokulu kazak ve hırkalar' },
  { id: 7, slug: 'gomlek', name: 'Gömlek', description: 'Oversize ve klasik gömlekler' },
  { id: 8, slug: 'etek', name: 'Etek', description: 'Mini, midi ve pilili etekler' },
  { id: 9, slug: 'ayakkabi', name: 'Ayakkabı', description: 'Bot, çizme ve günlük ayakkabılar' },
  { id: 10, slug: 'aksesuar', name: 'Aksesuar', description: 'Çanta, kemer ve takılar' }
]

const brands = [
  { id: 1, slug: 'stradivarius-studio', name: 'Stradivarius Studio' },
  { id: 2, slug: 'str-denim', name: 'STR Denim' },
  { id: 3, slug: 'night-out', name: 'Night Out' },
  { id: 4, slug: 'str-teen', name: 'STR Teen' },
  { id: 5, slug: 'casual-edit', name: 'Casual Edit' },
  { id: 6, slug: 'basic-essentials', name: 'Basic Essentials' },
  { id: 7, slug: 'minimal-line', name: 'Minimal Line' },
  { id: 8, slug: 'limited-edition', name: 'Limited Edition' }
]

const sampleImages = [
  '/images/latest/latest-01.jpg',
  '/images/latest/latest-06.jpg',
  '/images/latest/latest-08.jpg',
  '/images/latest/latest-09.jpg',
  '/images/latest/latest-10.jpg'
]

// Ana sayfadaki "SANA ÖZEL SON YENİLİKLER" ile birebir aynı isim ve fiyat listesi
const latestOverrides: Record<number, { title: string; price: number }> = {
  1: { title: 'D80 barrel fit jean', price: 2190 },
  2: { title: 'Dik yakalı balon ceket', price: 2190 },
  3: { title: 'Deri topuklu bot', price: 3990 },
  4: { title: 'Uzun kollu henley t-shirt', price: 1290 },
  5: { title: 'Suni deri düz stretch bot', price: 2190 },
  6: { title: 'D92 Straight fit geniş paça jean', price: 1990 },
  7: { title: 'Suni deri topuklu bot', price: 3990 },
  8: { title: 'D80 barrel fit jean', price: 2190 },
  9: { title: 'Dik yaka kaşe ceket', price: 2890 },
  10: { title: 'Kıvrık belli düz kesim pantolon', price: 1690 }
}

// Jean kategorisindeki 10 ürünün özel görsel ve fiyat listesi
const jeanOverrides: Record<number, { image: string; price: number; gallery?: string[] }> = {
  1: {
    image: '/images/jean/d-80_barel_fit_ana_görsel.webp',
    price: 2190,
    gallery: [
      '/images/jean/d-80_barel_fit_ana_görsel.webp',
      '/images/jean/d80_2.webp',
      '/images/jean/d80_3.webp',
      '/images/jean/d80_4.webp',
      '/images/jean/d80_5.webp',
      '/images/jean/d80_6.webp',
      '/images/jean/d80_7.webp',
      '/images/jean/d80_8.webp',
      '/images/jean/d80_9.webp'
    ]
  },
  11: { image: '/images/jean_2.webp', price: 2190 },
  21: { image: '/images/jean_3.webp', price: 2190 },
  31: { image: '/images/jean_4.webp', price: 1990 },
  41: { image: '/images/jean_5.webp', price: 2190 },
  51: { image: '/images/jean_6.webp', price: 1990 },
  61: { image: '/images/jean_7.webp', price: 2190 },
  71: { image: '/images/jean_8.webp', price: 2190 },
  81: { image: '/images/jean_9.webp', price: 2190 },
  91: { image: '/images/jean_10.webp', price: 1990 }
}

// Pantolon kategorisindeki 10 ürünün özel görsel, başlık ve fiyat listesi
const pantolonOverrides: Record<number, { title: string; image: string; price: number; tag?: string }> = {
  2: { title: 'Çapraz belli şık bermuda', image: '/images/pantolon/pant_1.webp', price: 1690, tag: 'NIGHT OUT' },
  12: { title: 'Bengalina yüksek bel çan pantolon', image: '/images/pantolon/pant_2.webp', price: 1690, tag: 'NIGHT OUT' },
  22: { title: 'Düşük bel barrel jean', image: '/images/pantolon/pant_3.webp', price: 2190 },
  32: { title: 'Düşük bel barrel jean', image: '/images/pantolon/pant_4.webp', price: 2190 },
  42: { title: 'Straight fit suni deri pantolon', image: '/images/pantolon/pant_5.webp', price: 1890, tag: 'NIGHT OUT' },
  52: { title: 'Kemerli dökümlü düz kesim pantolon', image: '/images/pantolon/pant_6.webp', price: 1890 },
  62: { title: 'Ayarlanabilir düğmeli klasik pantolon', image: '/images/pantolon/pant_7.webp', price: 1890 },
  72: { title: 'Yumuşak dokulu palazzo jogger pantolon', image: '/images/pantolon/pant_8.webp', price: 1890 },
  82: { title: 'Bengalina yüksek bel çan pantolon', image: '/images/pantolon/pant_9.webp', price: 1690, tag: 'NIGHT OUT' },
  92: { title: 'Kemerli dökümlü düz kesim pantolon', image: '/images/pantolon/pant_10.webp', price: 1890 }
}

const colorPalette = [
  { name: 'Açık Mavi', hex: '#9ab4c9' },
  { name: 'Kahverengi', hex: '#3b2b23' },
  { name: 'Orta Mavi', hex: '#5a7fa3' },
  { name: 'Koyu Mavi', hex: '#162238' },
  { name: 'Koyu Gri', hex: '#222222' },
  { name: 'Ekru', hex: '#f4f4f0' }
]

const baseTitles: Record<string, string[]> = {
  jean: ['D80 barrel fit jean', 'D92 straight fit geniş paça jean', 'D91 düşük bel geniş paça jean', 'Çapraz belli baggy jean', 'D85 mom fit jean'],
  pantolon: ['Ayarlanabilir düğmeli klasik pantolon', 'Geniş paça krep pantolon', 'Yüksek bel pileli pantolon', 'Kargo cepli rahat pantolon', 'Düz kesim ofis pantolonu'],
  elbise: ['Dantel detaylı mini elbise', 'Saten askılı midi elbise', 'Triko bodycon elbise', 'Oversize gömlek elbise', 'Asimetrik kesim gece elbisesi'],
  ceket: ['Basic dik yaka suni kürk ceket', 'Oversize suni deri biker ceket', 'Kruveze kesim blazer ceket', 'Kısa kaşe ceket', 'Yıkamalı denim ceket'],
  tisort: ['Kaşmir uzun kollu V yaka t-shirt', 'Fitted fit basic t-shirt', 'Baskılı oversize t-shirt', 'Dantel yakalı uzun kollu üst', 'Kare yaka fitilli t-shirt'],
  triko: ['Bisiklet yaka yumuşak kazak', 'V yaka düğmeli hırka', 'Çizgili oversize triko', 'Balıkçı yaka fitilli kazak', 'Kısa kesim örgü hırka'],
  gomlek: ['Poplin oversize gömlek', 'Saten dökümlü gömlek', 'Çizgili boyfriend gömlek', 'Kısa kesim keten gömlek', 'Fiyonk yakalı bluz'],
  etek: ['Kemerli mini pileli etek', 'Yırtmaçlı denim midi etek', 'Suni deri kalem etek', 'Saten biyeli midi etek', 'Fırfırlı kısa etek'],
  ayakkabi: ['Topuklu sivri burun çizme', 'Kalın tabanlı chelsea bot', 'Klasik rugan loafer', 'Düz günlük sneaker', 'İnce bantlı topuklu sandalet'],
  aksesuar: ['Omuz askılı suni deri çanta', 'Metal tokalı deri kemer', 'Oversize kaşkol atkı', 'Altın kaplama halka küpe', 'Güneş gözlüğü klasik çerçeve']
}

const products = Array.from({ length: 100 }, (_, i) => {
  const id = i + 1
  const cat = categories[i % categories.length]!
  const brand = brands[i % brands.length]!
  const titlePool = baseTitles[cat.slug] ?? ['Yeni sezon ürün']
  const customLatest = latestOverrides[id]
  const customJean = cat.slug === 'jean' ? jeanOverrides[id] : undefined
  const customPantolon = cat.slug === 'pantolon' ? pantolonOverrides[id] : undefined
  const custom = customJean || customPantolon

  const baseTitle = customLatest?.title ?? customPantolon?.title ?? titlePool[Math.floor(i / categories.length) % titlePool.length]!
  const price = customLatest?.price ?? (custom ? custom.price : 790 + (i % 10) * 200)
  const hasDiscount = !customLatest && !custom && i % 4 === 0
  const img = custom ? custom.image : sampleImages[i % sampleImages.length]!
  const sizes = cat.slug === 'jean' || cat.slug === 'pantolon' ? ['32', '34', '36', '38', '40', '42'] : cat.slug === 'ayakkabi' ? ['36', '37', '38', '39', '40'] : ['XS', 'S', 'M', 'L', 'XL']
  const variants = colorPalette.slice(0, 3 + (i % 3)).map((c, idx) => ({
    ...c,
    image: idx === 0 && custom ? custom.image : sampleImages[(i + idx) % sampleImages.length]!
  }))

  return {
    id,
    slug: `${baseTitle.toLocaleLowerCase('tr-TR').replace(/[^a-z0-9ğüşıöç]+/g, '-').replace(/^-|-$/g, '')}-${id}`,
    title: baseTitle,
    price,
    ...(hasDiscount ? { oldPrice: price + 400, badge: 'İNDİRİM' } : i % 3 === 0 ? { badge: 'YENİ' } : {}),
    image: img,
    category: cat.slug,
    brand: brand.slug,
    tag: customPantolon?.tag ?? (i % 2 === 0 ? 'NIGHT OUT' : 'NEW COLLECTION'),
    code: `${1400 + id}/${100 + (id % 899)}/712`,
    modelInfo: 'MODELİN BOYU: 173 CM - MODELİN GİYDİĞİ BEDEN: 36',
    description: `${baseTitle}. Günlük ve şehir stiline uygun, modern kalıplı yeni sezon tasarımı.`,
    materialOuter: cat.slug === 'jean' ? '%99 pamuk, %1 elastan' : '%65 polyester, %30 viskoz, %5 elastan',
    materialLining: '%100 pamuk',
    sizes,
    gallery: customJean?.gallery
      ? customJean.gallery
      : custom
        ? [custom.image, ...Array.from({ length: 8 }, (_, g) => sampleImages[(i + g) % sampleImages.length]!)]
        : Array.from({ length: 9 }, (_, g) => sampleImages[(i + g) % sampleImages.length]!),
    colors: variants.map((v) => v.hex),
    colorVariants: variants,
    rating: Number((4 + (i % 10) * 0.1).toFixed(1)),
    inStock: customLatest || custom ? true : i % 11 !== 0
  }
})

const campaigns = [
  { id: 1, slug: 'kis-indirimi', title: 'Kış İndirimi %40\'a Varan', discountPercent: 40, active: true },
  { id: 2, slug: 'night-out', title: 'Night Out Koleksiyonu', discountPercent: 0, active: true },
  { id: 3, slug: 'denim-gunleri', title: 'Denim Günleri', discountPercent: 20, active: true }
]

const banners = [
  { id: 1, title: 'Yeni Sezon Koleksiyonu', subtitle: 'D80 Barrel Fit & Yeni Denimler', image: '/images/jean/d-80_barel_fit_ana_görsel.webp', link: '/category/jean' },
  { id: 2, title: 'Night Out', subtitle: 'Gece stiline özel parçalar', image: '/images/latest/latest-06.jpg', link: '/category/elbise' }
]

fs.writeFileSync(path.join(dataDir, 'products.json'), JSON.stringify(products, null, 2))
fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categories, null, 2))
fs.writeFileSync(path.join(dataDir, 'brands.json'), JSON.stringify(brands, null, 2))
fs.writeFileSync(path.join(dataDir, 'campaigns.json'), JSON.stringify(campaigns, null, 2))
fs.writeFileSync(path.join(dataDir, 'banners.json'), JSON.stringify(banners, null, 2))

console.log(`Üretildi: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka.`)
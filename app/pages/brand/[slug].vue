<script setup lang="ts">
import type { ApiProduct } from '~/composables/useProducts'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const brandTitle = computed(() => {
  if (!slug.value) return 'STRADIVARIUS'
  return slug.value
    .split('-')
    .map((word) => word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1))
    .join(' ')
    .toLocaleUpperCase('tr-TR')
})

useSeoMeta({
  title: () => `${brandTitle.value} | Marka Koleksiyonu | Stradivarius`,
  description: () => `${brandTitle.value} markasına ait en yeni giyim, ayakkabı ve aksesuar ürünlerini keşfedin.`
})

const { fetchProducts } = useProducts()
const products = ref<ApiProduct[]>([])
const loading = ref(true)

async function loadBrandProducts() {
  loading.value = true
  try {
    const res = await fetchProducts({ limit: 40 })
    const all = res?.data ?? []
    const q = slug.value.toLocaleLowerCase('tr-TR')
    const matched = all.filter(
      (p) =>
        p.title.toLocaleLowerCase('tr-TR').includes(q) ||
        (p.category && p.category.toLocaleLowerCase('tr-TR').includes(q))
    )
    products.value = matched.length > 0 ? matched : all.slice(0, 12)
  } catch (err) {
    console.error('Marka ürünleri yüklenemedi:', err)
    products.value = []
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadBrandProducts()
})

watch(slug, () => {
  loadBrandProducts()
})

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'
}
</script>

<template>
  <section class="brand-page">
    <div class="brand-header">
      <p class="kicker">MARKA KOLEKSİYONU</p>
      <h1 class="brand-title">{{ brandTitle }}</h1>
      <p class="brand-count">{{ products.length }} ürün listeleniyor</p>
    </div>

    <div v-if="loading" class="state-box">Ürünler yükleniyor...</div>

    <div v-else-if="products.length === 0" class="state-box">
      <p>Bu marka için henüz ürün bulunamadı.</p>
      <NuxtLink to="/search" class="btn-outline">TÜM ÜRÜNLERİ GÖR</NuxtLink>
    </div>

    <div v-else class="products-grid">
      <NuxtLink
        v-for="item in products"
        :key="item.id"
        :to="`/product/${item.slug}`"
        class="product-card"
      >
        <div class="img-wrap">
          <img :src="item.image" :alt="item.title" class="product-img" />
        </div>
        <div class="product-meta">
          <p class="product-title">{{ item.title }}</p>
          <p class="product-price">{{ formatPrice(item.price) }}</p>
        </div>
      </NuxtLink>
    </div>

    <div class="bottom-nav">
      <NuxtLink to="/" class="back-link">← ANA SAYFAYA DÖN</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.brand-page {
  min-height: 75vh;
  padding: 110px 40px 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.brand-header {
  max-width: 760px;
  margin: 0 auto 48px;
  text-align: center;
}

.kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #777777;
  margin-bottom: 8px;
}

.brand-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.03em;
  margin-bottom: 10px;
}

.brand-count {
  font-size: 12px;
  color: #666666;
}

.state-box {
  padding: 80px 20px;
  text-align: center;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.btn-outline {
  border: 1px solid #111111;
  background: #ffffff;
  color: #111111;
  padding: 10px 22px;
  font-size: 11px;
  font-weight: 700;
  text-decoration: none;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  max-width: 1360px;
  margin: 0 auto;
}

.product-card {
  text-decoration: none;
  color: #111111;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.img-wrap {
  aspect-ratio: 3 / 4;
  background: #f5f5f5;
  overflow: hidden;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-img {
  transform: scale(1.03);
}

.product-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.product-title {
  font-size: 12px;
  font-weight: 500;
}

.product-price {
  font-size: 12px;
  font-weight: 700;
}

.bottom-nav {
  text-align: center;
  margin-top: 48px;
}

.back-link {
  font-size: 12px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
  border-bottom: 1.5px solid #111111;
  padding-bottom: 2px;
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .brand-page {
    padding: 96px 16px 60px;
  }
}
</style>
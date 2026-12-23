<script setup lang="ts">
import type { ApiProduct } from '~/composables/useProducts'

useSeoMeta({
  title: 'Ürün Ara | Stradivarius',
  description: 'Koleksiyondaki tüm giyim, ayakkabı ve aksesuar ürünlerini arayın ve filtreleyin.'
})

const route = useRoute()
const { fetchProducts } = useProducts()

const query = ref(String(route.query.q || ''))
const allProducts = ref<ApiProduct[]>([])
const loading = ref(true)

async function loadProducts() {
  loading.value = true
  try {
    const res = await fetchProducts({ limit: 100 })
    allProducts.value = res?.data ?? []
  } catch (err) {
    console.error('Ürünler yüklenemedi:', err)
    allProducts.value = []
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadProducts()
})

const filteredProducts = computed(() => {
  const q = query.value.trim().toLocaleLowerCase('tr-TR')
  if (!q) return allProducts.value
  return allProducts.value.filter(
    (p) =>
      p.title.toLocaleLowerCase('tr-TR').includes(q) ||
      (p.category && p.category.toLocaleLowerCase('tr-TR').includes(q))
  )
})

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'
}
</script>

<template>
  <section class="search-page">
    <div class="search-header">
      <h1 class="search-title">ÜRÜN ARA</h1>
      <div class="search-input-wrap">
        <input
          v-model="query"
          type="search"
          placeholder="Ne arıyorsunuz? (örn. ceket, elbise, jean...)"
          class="search-input"
          aria-label="Ürün ara"
        />
        <button v-if="query" type="button" class="clear-btn" @click="query = ''">TEMİZLE</button>
      </div>
      <p class="result-count">{{ filteredProducts.length }} ürün bulundu</p>
    </div>

    <div v-if="loading" class="state-box">Ürünler yükleniyor...</div>

    <div v-else-if="filteredProducts.length === 0" class="state-box">
      <p>"{{ query }}" için eşleşen ürün bulunamadı.</p>
      <button type="button" class="btn-outline" @click="query = ''">TÜM ÜRÜNLERİ GÖSTER</button>
    </div>

    <div v-else class="products-grid">
      <NuxtLink
        v-for="item in filteredProducts"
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
  </section>
</template>

<style scoped>
.search-page {
  min-height: 75vh;
  padding: 100px 40px 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.search-header {
  max-width: 720px;
  margin: 0 auto 48px;
  text-align: center;
}

.search-title {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.03em;
  margin-bottom: 24px;
}

.search-input-wrap {
  display: flex;
  align-items: center;
  border-bottom: 1.5px solid #111111;
  padding-bottom: 8px;
  gap: 12px;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 15px;
  background: transparent;
}

.clear-btn {
  border: none;
  background: transparent;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  color: #555555;
}

.result-count {
  margin-top: 12px;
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
  cursor: pointer;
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

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .search-page {
    padding: 90px 16px 60px;
  }
}
</style>
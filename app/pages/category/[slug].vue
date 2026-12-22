<script setup lang="ts">
const route = useRoute()
const { fetchProducts } = useProducts()

const slug = computed(() => String(route.params.slug || 'jean'))
const sort = ref<string>('')
const page = ref<number>(1)
const limit = 12

const { data, pending, error, refresh } = await useAsyncData(
  () => `category-${slug.value}-${sort.value}-${page.value}`,
  () => fetchProducts({ category: slug.value, sort: sort.value || undefined, page: page.value, limit }),
  { watch: [slug, sort, page] }
)

const products = computed(() => data.value?.data ?? [])
const total = computed(() => data.value?.meta?.total ?? data.value?.total ?? products.value.length)
const totalPages = computed(() => Math.max(1, Math.ceil(total.value / limit)))

watch([slug, sort], () => {
  page.value = 1
})

useSeoMeta({
  title: () => `${slug.value.toUpperCase()} | Stradivarius`,
  description: () => `Stradivarius ${slug.value} koleksiyonu yeni sezon ürünleri`
})
</script>

<template>
  <section class="category-page">
    <header class="category-header">
      <div>
        <h1 class="category-title">{{ slug.toUpperCase() }}</h1>
        <p class="category-count">{{ total }} ürün</p>
      </div>

      <select v-model="sort" class="sort-select" aria-label="Sıralama">
        <option value="">Önerilen</option>
        <option value="price_asc">Fiyat: Artan</option>
        <option value="price_desc">Fiyat: Azalan</option>
        <option value="rating">Puana Göre</option>
      </select>
    </header>

    <!-- Yükleniyor durumu -->
    <div v-if="pending" class="state-box">Ürünler yükleniyor...</div>

    <!-- Hata durumu -->
    <div v-else-if="error" class="state-box error-box">
      <p>Ürünler yüklenirken bir hata oluştu. Express API'nin (port 3001) çalıştığından emin ol.</p>
      <button type="button" class="retry-btn" @click="refresh()">Tekrar Dene</button>
    </div>

    <!-- Boş durum -->
    <div v-else-if="products.length === 0" class="state-box">
      Bu kategoride ürün bulunamadı.
    </div>

    <!-- Ürün listesi -->
    <template v-else>
      <div class="products-grid">
        <MoleculesProductCard
          v-for="item in products"
          :key="item.id"
          :product="item"
        />
      </div>

      <!-- Sayfalama -->
      <div v-if="totalPages > 1" class="pagination">
        <button
          type="button"
          class="page-btn"
          :disabled="page <= 1"
          @click="page--"
        >
          ← Önceki
        </button>
        <span class="page-info">{{ page }} / {{ totalPages }}</span>
        <button
          type="button"
          class="page-btn"
          :disabled="page >= totalPages"
          @click="page++"
        >
          Sonraki →
        </button>
      </div>
    </template>
  </section>
</template>

<style scoped>
.category-page {
  min-height: 100vh;
  padding: 100px 40px 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.category-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 32px;
  border-bottom: 1px solid #ececec;
  padding-bottom: 16px;
}

.category-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.category-count {
  font-size: 13px;
  color: #666666;
  margin-top: 4px;
}

.sort-select {
  border: 1px solid #d4d4d4;
  background: #ffffff;
  padding: 8px 12px;
  font-size: 13px;
  color: #111111;
  cursor: pointer;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px 16px;
}

.state-box {
  padding: 64px 20px;
  text-align: center;
  font-size: 15px;
  color: #555555;
}

.error-box {
  color: #b91c1c;
}

.retry-btn {
  margin-top: 12px;
  border: 1px solid #111111;
  background: #111111;
  color: #ffffff;
  padding: 10px 20px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.pagination {
  margin-top: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.page-btn {
  border: 1px solid #111111;
  background: #ffffff;
  color: #111111;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.page-info {
  font-size: 13px;
  font-weight: 600;
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .category-page {
    padding: 88px 16px 64px;
  }
  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
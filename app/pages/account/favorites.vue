<script setup lang="ts">
import type { ApiProduct } from '~/composables/useProducts'

const { user, authReady } = useAuth()
const { favorites, loading: favLoading, toggleFavorite } = useUserData()
const { fetchProducts } = useProducts()

const allProducts = ref<ApiProduct[]>([])
const productsLoading = ref(true)

async function loadProducts() {
  productsLoading.value = true
  try {
    const res = await fetchProducts({ limit: 100 })
    allProducts.value = res?.data ?? []
  } catch (err) {
    console.error('Favori ürünleri çekilemedi:', err)
    allProducts.value = []
  } finally {
    productsLoading.value = false
  }
}

onMounted(() => {
  loadProducts()
})

const favoriteProducts = computed(() => {
  const favIds = new Set(favorites.value.map((id) => String(id)))
  return allProducts.value.filter((p) => favIds.has(String(p.id)))
})

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'
}

useSeoMeta({
  title: 'Favorilerim | Stradivarius'
})
</script>

<template>
  <section class="favorites-page">
    <div class="favorites-header">
      <div>
        <h1 class="favorites-title">FAVORİLERİM</h1>
        <p class="favorites-count">
          {{ favoriteProducts.length }} ürün
        </p>
      </div>
      <NuxtLink to="/" class="back-link">Alışverişe Devam Et →</NuxtLink>
    </div>

    <!-- Auth henüz hazır değilse -->
    <div v-if="!authReady || productsLoading || favLoading" class="state-box">
      Favoriler yükleniyor...
    </div>

    <!-- Giriş yapılmamışsa -->
    <div v-else-if="!user" class="state-box">
      <p>Favorilerini görüntülemek için giriş yapmalısın.</p>
      <NuxtLink to="/login" class="primary-btn">Giriş Yap</NuxtLink>
    </div>

    <!-- Favori boşsa -->
    <div v-else-if="favoriteProducts.length === 0" class="state-box">
      <p>Henüz favorilerine ürün eklemedin.</p>
      <NuxtLink to="/" class="primary-btn">Ürünleri Keşfet</NuxtLink>
    </div>

    <!-- Favori ürünler -->
    <div v-else class="favorites-grid">
      <article
        v-for="item in favoriteProducts"
        :key="item.id"
        class="fav-card"
      >
        <div class="fav-img-wrap">
          <NuxtLink :to="`/product/${item.slug}`">
            <img :src="item.image" :alt="item.title" class="fav-img" />
          </NuxtLink>

          <button
            type="button"
            class="remove-fav-btn"
            aria-label="Favorilerden çıkar"
            @click="toggleFavorite(item.id)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#111111" stroke="#111111" stroke-width="1.5">
              <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
            </svg>
          </button>
        </div>

        <div class="fav-meta">
          <NuxtLink :to="`/product/${item.slug}`" class="fav-title">
            {{ item.title.toUpperCase() }}
          </NuxtLink>
          <span class="fav-price">{{ formatPrice(item.price) }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.favorites-page {
  min-height: 75vh;
  padding: 110px 40px 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.favorites-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-bottom: 1px solid #e5e5e5;
  padding-bottom: 20px;
  margin-bottom: 36px;
}

.favorites-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.favorites-count {
  font-size: 13px;
  color: #666666;
  margin-top: 6px;
}

.back-link {
  font-size: 13px;
  font-weight: 600;
  color: #111111;
  text-decoration: none;
}

.back-link:hover {
  text-decoration: underline;
}

.state-box {
  padding: 80px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  font-size: 15px;
}

.primary-btn {
  background: #111111;
  color: #ffffff;
  padding: 12px 24px;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px 16px;
}

.fav-img-wrap {
  position: relative;
  aspect-ratio: 3 / 4;
  background: #f4f4f4;
  overflow: hidden;
  margin-bottom: 10px;
}

.fav-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.remove-fav-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.fav-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fav-title {
  font-size: 13px;
  font-weight: 600;
  color: #111111;
  text-decoration: none;
}

.fav-title:hover {
  text-decoration: underline;
}

.fav-price {
  font-size: 13px;
  color: #444444;
}

@media (max-width: 1024px) {
  .favorites-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .favorites-page {
    padding: 96px 20px 64px;
  }
}
</style>
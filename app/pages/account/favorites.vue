<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import type { ApiProduct } from '~/composables/useProducts'

definePageMeta({
  layout: 'default',
  middleware: 'auth'
})

const { user, authReady } = useAuth()
const { favorites, loading: favLoading, toggleFavorite } = useUserData()
const { fetchProducts } = useProducts()
const cartStore = useCartStore()

const allProducts = ref<ApiProduct[]>([])
const productsLoading = ref(true)
const viewMode = ref<'model' | 'product'>('model')
const showBoardsBanner = ref(true)
const isMiniCartOpen = ref(false)
const lastAdded = ref<{ image: string; title: string }>({ image: '', title: '' })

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

function getDisplayImage(item: ApiProduct): string {
  if (viewMode.value === 'model') {
    return item.gallery?.[0] || item.image
  }
  return item.image || item.gallery?.[1] || item.gallery?.[0] || ''
}

function getCardSizeClass(idx: number): string {
  const pattern = ['is-tall', 'is-short', 'is-tall', 'is-short', 'is-short', 'is-tall', 'is-short', 'is-tall']
  return pattern[idx % pattern.length] ?? 'is-tall'
}

function handleAddToCart(item: ApiProduct) {
  const defaultSize = item.sizes?.[0] ?? 'S'
  const defaultColor = item.colorVariants?.[0]?.name ?? 'Standart'
  const img = item.colorVariants?.[0]?.image ?? item.image

  cartStore.addItem?.({
    productId: String(item.id),
    title: item.title,
    price: item.price,
    image: img,
    color: defaultColor,
    size: defaultSize,
    quantity: 1
  })

  lastAdded.value = { image: img, title: item.title }
  isMiniCartOpen.value = true
}

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'
}

useSeoMeta({
  title: 'Favorileriniz | Stradivarius',
  description: 'Favori Stradivarius ürünlerinizi görüntüleyin, model veya ürün görünümünde inceleyin ve hızlıca sepete ekleyin.'
})
</script>

<template>
  <section class="favorites-page">
    <!-- Üst PANOLARINIZ YENİ Bandı -->
    <div v-if="showBoardsBanner" class="boards-banner">
      <button
        type="button"
        class="banner-close"
        aria-label="Kapat"
        @click="showBoardsBanner = false"
      >
        ×
      </button>

      <div class="boards-inner">
        <div class="boards-title-row">
          <h2 class="boards-title">PANOLARINIZ</h2>
          <span class="new-badge">YENİ</span>
        </div>
        <p class="boards-desc">Bayıldığın ürünleri kaydet ve panolarda düzenle</p>
        <button type="button" class="new-board-btn">+ YENİ PANO</button>
      </div>
    </div>

    <!-- Başlık + MODEL / ÜRÜN geçişi -->
    <div class="favorites-header">
      <div>
        <h1 class="favorites-title">FAVORİLERİNİZ</h1>
        <p class="favorites-count">
          {{ favoriteProducts.length }} MAKALELER
        </p>
      </div>

      <div class="view-toggle" role="group" aria-label="Görünüm modu">
        <button
          type="button"
          class="toggle-btn"
          :class="{ active: viewMode === 'model' }"
          :aria-pressed="viewMode === 'model'"
          @click="viewMode = 'model'"
        >
          MODEL
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ active: viewMode === 'product' }"
          :aria-pressed="viewMode === 'product'"
          @click="viewMode = 'product'"
        >
          ÜRÜN
        </button>
      </div>
    </div>

    <!-- Yükleniyor -->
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

    <!-- 4 sütunlu Masonry (Pinterest tarzı) Favoriler Düzeni -->
    <div v-else class="favorites-masonry" :class="`mode-${viewMode}`">
      <article
        v-for="(item, idx) in favoriteProducts"
        :key="item.id"
        class="fav-card"
        :class="getCardSizeClass(idx)"
      >
        <div class="fav-img-wrap">
          <NuxtLink :to="`/product/${item.slug}`" class="fav-img-link">
            <img :src="getDisplayImage(item)" :alt="item.title" class="fav-img" />
          </NuxtLink>

          <!-- Sağ üst kalp (favoriden çıkar) -->
          <button
            type="button"
            class="fav-heart-btn"
            aria-label="Favorilerden çıkar"
            @click="toggleFavorite(item.id)"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#111111" stroke="#111111" stroke-width="1.5" aria-hidden="true">
              <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
            </svg>
          </button>

          <!-- MODEL modunda sağ alttaki küçük aksiyonlar -->
          <div v-if="viewMode === 'model'" class="model-overlay-actions">
            <button type="button" class="overlay-icon-btn" aria-label="Daha fazla">···</button>
            <button
              type="button"
              class="overlay-icon-btn"
              aria-label="Sepete ekle"
              @click="handleAddToCart(item)"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M6 7h12l1 13H5L6 7z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
            </button>
          </div>
        </div>

        <!-- ÜRÜN modunda alt bilgi + Sepete Ekle -->
        <div v-if="viewMode === 'product'" class="fav-meta">
          <NuxtLink :to="`/product/${item.slug}`" class="fav-title">
            {{ item.title }}
          </NuxtLink>
          <span class="fav-price">{{ formatPrice(item.price) }}</span>

          <div class="product-actions">
            <button
              type="button"
              class="add-to-cart-btn"
              @click="handleAddToCart(item)"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M6 7h12l1 13H5L6 7z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
              <span>SEPETE EKLE</span>
            </button>
            <button type="button" class="more-dots-btn" aria-label="Daha fazla">···</button>
          </div>
        </div>
      </article>
    </div>

    <!-- Mini Sepet Drawer -->
    <OrganismsMiniCartDrawer
      :is-open="isMiniCartOpen"
      :added-image="lastAdded.image"
      :added-title="lastAdded.title"
      @close="isMiniCartOpen = false"
    />
  </section>
</template>

<style scoped>
.favorites-page {
  min-height: 80vh;
  padding: 72px 0 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

/* Panolarınız YENİ Bandı */
.boards-banner {
  position: relative;
  background: #f5f5f5;
  padding: 28px 64px 30px;
}

.banner-close {
  position: absolute;
  top: 18px;
  right: 48px;
  border: none;
  background: transparent;
  font-size: 24px;
  line-height: 1;
  color: #111111;
  cursor: pointer;
}

.boards-inner {
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.boards-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.boards-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin: 0;
}

.new-badge {
  background: #a5d8ff;
  color: #111111;
  font-size: 9px;
  font-weight: 700;
  padding: 2px 5px;
  letter-spacing: 0.04em;
}

.boards-desc {
  font-size: 13px;
  color: #222222;
  margin: 0 0 6px;
}

.new-board-btn {
  background: #111111;
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 9px 18px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.favorites-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  max-width: 1440px;
  margin: 0 auto;
  padding: 36px 64px 18px;
}

.favorites-title {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin: 0;
}

.favorites-count {
  font-size: 11px;
  font-weight: 600;
  color: #111111;
  margin-top: 10px;
  letter-spacing: 0.03em;
}

.view-toggle {
  display: flex;
  align-items: center;
  gap: 18px;
}

.toggle-btn {
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  padding: 4px 0;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #777777;
  cursor: pointer;
}

.toggle-btn.active {
  color: #111111;
  border-bottom-color: #111111;
}

.state-box {
  padding: 90px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  font-size: 14px;
}

.primary-btn {
  background: #111111;
  color: #ffffff;
  padding: 12px 24px;
  text-decoration: none;
  font-size: 12px;
  font-weight: 600;
}

/* Masonry (Pinterest tarzı) 4 Sütun */
.favorites-masonry {
  max-width: 1440px;
  margin: 0 auto;
  column-count: 4;
  column-gap: 4px;
  padding: 0 64px;
}

.fav-card {
  break-inside: avoid;
  page-break-inside: avoid;
  margin-bottom: 4px;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
  width: 100%;
}

.fav-img-wrap {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #f2f2f2;
}

/* Asimetrik boylar (Orijinal Stradivarius düzeni) */
.mode-model .fav-card.is-tall .fav-img-wrap {
  aspect-ratio: 3 / 4.8;
}

.mode-model .fav-card.is-short .fav-img-wrap {
  aspect-ratio: 3 / 3.4;
}

.mode-product .fav-card.is-tall .fav-img-wrap {
  aspect-ratio: 3 / 4.2;
}

.mode-product .fav-card.is-short .fav-img-wrap {
  aspect-ratio: 3 / 2.9;
}

.fav-img-link {
  display: block;
  width: 100%;
  height: 100%;
}

.fav-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.fav-card:hover .fav-img {
  transform: scale(1.02);
}

.mode-product .fav-img {
  object-fit: contain;
  padding: 18px;
  box-sizing: border-box;
}

.fav-heart-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  background: transparent;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.model-overlay-actions {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.overlay-icon-btn {
  border: none;
  background: rgba(255, 255, 255, 0.72);
  color: #111111;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
}

/* ÜRÜN modu alt bilgi */
.fav-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 14px 16px;
  background: #f5f5f5;
}

.fav-title {
  font-size: 12px;
  font-weight: 500;
  color: #111111;
  text-decoration: none;
}

.fav-title:hover {
  text-decoration: underline;
}

.fav-price {
  font-size: 12px;
  font-weight: 700;
  color: #111111;
}

.product-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 6px;
}

.add-to-cart-btn {
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: #111111;
  cursor: pointer;
}

.add-to-cart-btn:hover {
  text-decoration: underline;
}

.more-dots-btn {
  border: none;
  background: transparent;
  color: #555555;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
}

@media (max-width: 1024px) {
  .favorites-masonry {
    column-count: 2;
    padding: 0 16px;
  }
  .boards-banner,
  .favorites-header {
    padding-left: 16px;
    padding-right: 16px;
  }
}
</style>
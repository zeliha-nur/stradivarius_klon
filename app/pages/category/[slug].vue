<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const route = useRoute()
const { fetchProducts } = useProducts()
const { favorites, toggleFavorite } = useUserData()
const cartStore = useCartStore()

const pageEl = ref<HTMLElement | null>(null)
const slug = computed(() => String(route.params.slug || 'jean'))
const sort = ref<string>('')
const page = ref<number>(1)
const limit = 12

const activeSubFilter = ref('TÜMÜNÜ GÖR')
const viewMode = ref<'editorial' | 'grid2' | 'grid4'>('editorial')
const showFilterPanel = ref(false)
const addedToast = ref('')

// Sadece 'jean' gri arka planlı, diğer TÜM kategoriler beyaz arka planlı (light theme)
const isLightCategory = computed(() => slug.value !== 'jean')

const subFiltersByCategory: Record<string, string[]> = {
  jean: [
    'TÜMÜNÜ GÖR',
    'D92',
    'D98',
    'İSPANYOL PAÇA',
    'STRAIGHT FIT',
    'BARREL',
    'D67',
    'D80',
    'GENİŞ PAÇA',
    'DÜŞÜK BEL',
    'KISA - UZUN',
    'STR TEEN'
  ],
  pantolon: [
    'TÜMÜNÜ GÖR',
    'EŞOFMAN',
    'SMART CASUAL',
    'BARREL',
    'KARGO',
    'EKOSE',
    'BERMUDA ŞORT',
    'KISA - UZUN',
    'STR TEEN',
    'SPORT GİYİM'
  ]
}

const currentSubFilters = computed(() => {
  return subFiltersByCategory[slug.value] ?? ['TÜMÜNÜ GÖR', 'YENİ', 'ÖZEL FİYATLAR', 'STR TEEN']
})

const categoryTitle = computed(() => {
  if (slug.value === 'jean') return 'Kot pantolon'
  return slug.value
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
})

const { data, pending, error, refresh } = await useAsyncData(
  () => `category-${slug.value}-${sort.value}-${page.value}`,
  () => fetchProducts({ category: slug.value, sort: sort.value || undefined, page: page.value, limit }),
  { watch: [slug, sort, page] }
)

const products = computed(() => data.value?.data ?? [])
const total = computed(() => data.value?.meta?.total ?? data.value?.total ?? products.value.length)
const totalPages = computed(() => Math.max(1, Math.ceil(total.value / limit)))

// Alt kategori filtresine göre client-side süzme
const filteredProducts = computed(() => {
  if (activeSubFilter.value === 'TÜMÜNÜ GÖR') return products.value
  const key = activeSubFilter.value.toLowerCase()
  const matched = products.value.filter((p: any) =>
    String(p.title || '').toLowerCase().includes(key)
  )
  return matched.length > 0 ? matched : products.value
})

watch([slug, sort], () => {
  page.value = 1
})

onMounted(() => {
  let rafId = 0
  const updateParallax = () => {
    rafId = 0
    if (!pageEl.value) return
    const offset = Math.max(-120, Math.min(120, -window.scrollY * 0.18))
    pageEl.value.style.setProperty('--bg-parallax', `${offset.toFixed(1)}px`)
  }
  const onScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(updateParallax)
  }
  updateParallax()
  window.addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    if (rafId) cancelAnimationFrame(rafId)
  })
})

function isFavorite(id: string | number) {
  return favorites.value.some((f) => String(f) === String(id))
}

function getCardSizes(item: any): string[] {
  if (Array.isArray(item.sizes) && item.sizes.length > 0) return item.sizes
  return ['32', '34', '36', '38', '40', '42', '44']
}

function quickAdd(item: any, size: string) {
  const defaultColor = item.colorVariants?.[0]?.name ?? 'Standart'
  const img = item.colorVariants?.[0]?.image ?? item.image

  cartStore.addItem?.({
    productId: String(item.id),
    title: item.title,
    price: item.price,
    image: img,
    color: defaultColor,
    size,
    quantity: 1
  })

  addedToast.value = `${item.title} (${size}) sepete eklendi`
  setTimeout(() => {
    addedToast.value = ''
  }, 2200)
}

function formatPrice(val: number): string {
  return Number(val || 0).toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' TL'
}

// Editöryel modda: 0 = ortalanmış tek büyük, 1-2 = yan yana 2'li, 3 = ortalanmış tek büyük...
function isCenteredEditorial(idx: number): boolean {
  if (isLightCategory.value) return false
  return idx % 3 === 0
}

useSeoMeta({
  title: () => `${categoryTitle.value} | Stradivarius`,
  description: () => `Stradivarius ${categoryTitle.value} koleksiyonu yeni sezon ürünleri`
})
</script>

<template>
  <section ref="pageEl" class="category-page" :class="{ 'theme-light': isLightCategory }">
    <!-- Başlık (sticky dışında: kaydırınca sayfa ile birlikte yukarı gider) -->
    <div class="editorial-title-wrap">
      <h1 class="editorial-title">{{ categoryTitle }}</h1>
    </div>

    <!-- Şeffaf Yapışkan Filtre Çubuğu (sadece alt kategoriler + görünüm + filtrele) -->
    <div class="editorial-topbar">
      <div class="topbar-inner">
        <div class="topbar-left">
          <div class="subfilter-list">
            <button
              v-for="sub in currentSubFilters"
              :key="sub"
              type="button"
              class="subfilter-btn"
              :class="{ active: activeSubFilter === sub }"
              @click="activeSubFilter = sub"
            >
              {{ sub }}
            </button>
          </div>
        </div>

        <div class="topbar-right">
          <!-- GÖRÜNÜM Seçici -->
          <div class="view-controls">
            <span class="control-label">GÖRÜNÜM</span>
            <button
              type="button"
              class="view-icon-btn"
              :class="{ active: viewMode === 'editorial' }"
              title="Editöryel görünüm"
              @click="viewMode = 'editorial'"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <rect x="4" y="1" width="8" height="6" />
                <rect x="1" y="9" width="6" height="6" />
                <rect x="9" y="9" width="6" height="6" />
              </svg>
            </button>
            <button
              type="button"
              class="view-icon-btn"
              :class="{ active: viewMode === 'grid2' }"
              title="2 sütun"
              @click="viewMode = 'grid2'"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <rect x="1" y="1" width="6" height="14" />
                <rect x="9" y="1" width="6" height="14" />
              </svg>
            </button>
            <button
              type="button"
              class="view-icon-btn"
              :class="{ active: viewMode === 'grid4' }"
              title="4 sütun"
              @click="viewMode = 'grid4'"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <rect x="1" y="1" width="3" height="6" />
                <rect x="5" y="1" width="3" height="6" />
                <rect x="9" y="1" width="3" height="6" />
                <rect x="13" y="1" width="2" height="6" />
                <rect x="1" y="9" width="3" height="6" />
                <rect x="5" y="9" width="3" height="6" />
                <rect x="9" y="9" width="3" height="6" />
                <rect x="13" y="9" width="2" height="6" />
              </svg>
            </button>
          </div>

          <!-- FİLTRELE Butonu -->
          <button
            type="button"
            class="filter-toggle-btn"
            @click="showFilterPanel = !showFilterPanel"
          >
            <span>FİLTRELE</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="7" y1="12" x2="17" y2="12" />
              <line x1="10" y1="18" x2="14" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Açılır Sıralama/Filtre Barı -->
      <div v-if="showFilterPanel" class="filter-dropdown">
        <span class="filter-count">{{ total }} ürün listeleniyor</span>
        <div class="sort-pills">
          <button type="button" :class="{ active: sort === '' }" @click="sort = ''">Önerilen</button>
          <button type="button" :class="{ active: sort === 'price_asc' }" @click="sort = 'price_asc'">Fiyat: Artan</button>
          <button type="button" :class="{ active: sort === 'price_desc' }" @click="sort = 'price_desc'">Fiyat: Azalan</button>
          <button type="button" :class="{ active: sort === 'rating' }" @click="sort = 'rating'">Puana Göre</button>
        </div>
      </div>
    </div>

    <!-- Yükleniyor -->
    <div v-if="pending" class="state-box">Ürünler yükleniyor...</div>

    <!-- Hata -->
    <div v-else-if="error" class="state-box error-box">
      <p>Ürünler yüklenirken bir hata oluştu. Express API'nin (port 3001) çalıştığından emin ol.</p>
      <button type="button" class="retry-btn" @click="refresh()">Tekrar Dene</button>
    </div>

    <!-- Boş -->
    <div v-else-if="filteredProducts.length === 0" class="state-box">
      Bu kategoride ürün bulunamadı.
    </div>

    <!-- Ürün Akışı -->
    <template v-else>
      <div
        class="products-flow"
        :class="[`mode-${viewMode}`, { 'pantolon-flow': isLightCategory && viewMode === 'editorial' }]"
      >
        <article
          v-for="(item, idx) in filteredProducts"
          :key="item.id"
          class="editorial-card"
          :class="{
            'is-centered': viewMode === 'editorial' && isCenteredEditorial(idx),
            'is-half': viewMode === 'editorial' && !isCenteredEditorial(idx),
            'is-hero-pair': isLightCategory && viewMode === 'editorial' && idx < 2,
            'is-contained-pair': isLightCategory && viewMode === 'editorial' && idx >= 2
          }"
        >
          <div class="card-media">
            <NuxtLink :to="`/product/${item.slug}`" class="media-link">
              <img :src="item.image" :alt="item.title" class="media-img" />
            </NuxtLink>

            <!-- Sağ Üst Kalp -->
            <button
              type="button"
              class="heart-btn"
              :aria-label="isFavorite(item.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'"
              @click.prevent="toggleFavorite(item.id)"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                :fill="isFavorite(item.id) ? '#111111' : 'none'"
                stroke="#111111"
                stroke-width="1.6"
              >
                <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
              </svg>
            </button>

            <!-- Hover'da Açılan Beden Seçim Şeridi -->
            <div class="size-overlay">
              <span class="size-overlay-label">BEDEN</span>
              <div class="size-buttons">
                <button
                  v-for="sz in getCardSizes(item)"
                  :key="sz"
                  type="button"
                  class="size-chip"
                  @click.prevent="quickAdd(item, sz)"
                >
                  {{ sz }}
                </button>
              </div>
            </div>
          </div>

          <!-- Alt Bilgi Satırı -->
          <div class="card-info">
            <div class="info-left">
              <NuxtLink :to="`/product/${item.slug}`" class="item-title">
                {{ item.title }}
              </NuxtLink>
              <p class="item-price">{{ formatPrice(item.price) }}</p>
            </div>

            <div class="info-right">
              <img
                v-for="(v, vIdx) in (item.colorVariants?.slice(0, 3) || [])"
                :key="vIdx"
                :src="v.image || item.image"
                :alt="v.name || item.title"
                class="variant-thumb"
              />
            </div>
          </div>
        </article>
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

    <!-- Sepete Eklendi Bildirimi -->
    <div v-if="addedToast" class="added-toast">
      {{ addedToast }}
    </div>
  </section>
</template>

<style scoped>
.category-page {
  position: relative;
  min-height: 100vh;
  padding-top: 72px;
  padding-bottom: 80px;
  background-color: #7c7e80;
  color: #ffffff;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

/* Sabit parallax beton doku katmanı (Sadece Jean) */
.category-page::before {
  content: '';
  position: fixed;
  inset: -60px 0;
  z-index: 0;
  pointer-events: none;
  background-color: #6f7174;
  background-image:
    linear-gradient(180deg, rgba(20, 20, 22, 0.25) 0%, rgba(20, 20, 22, 0.06) 35%, rgba(20, 20, 22, 0.2) 100%),
    url('/images/arka_plan_rengi.jpg');
  background-size: 100% 100%, auto 100%;
  background-position: center, center top;
  background-repeat: no-repeat, repeat-x;
  transform: translate3d(0, var(--bg-parallax, 0px), 0);
  will-change: transform;
}

/* Beyaz Arka Planlı Tema (Jean dışındaki tüm kategoriler) */
.category-page.theme-light {
  background-color: #ffffff;
  color: #111111;
}

.category-page.theme-light::before {
  display: none;
}

.category-page > * {
  position: relative;
  z-index: 1;
}

/* Başlık: kaydırınca sayfa ile birlikte yukarı gider */
.editorial-title-wrap {
  padding: 20px 28px 6px;
}

/* Tam Şeffaf Yapışkan Filtre Çubuğu */
.editorial-topbar {
  position: sticky;
  top: 72px;
  z-index: 40;
  background: transparent;
  color: #ffffff;
  padding: 10px 28px 14px;
}

.theme-light .editorial-topbar {
  background: transparent;
  color: #111111;
}

.topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.topbar-left {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.editorial-title {
  font-size: 32px;
  font-weight: 500;
  letter-spacing: 0.01em;
  margin: 0;
  color: #ffffff;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
}

.theme-light .editorial-title {
  color: #111111;
  text-shadow: none;
}

.subfilter-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.subfilter-btn {
  border: 1px solid transparent;
  background: transparent;
  padding: 5px 10px;
  color: rgba(255, 255, 255, 0.92);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.4);
}

.theme-light .subfilter-btn {
  color: #555555;
  text-shadow: none;
}

.subfilter-btn:hover {
  color: #ffffff;
}

.theme-light .subfilter-btn:hover {
  color: #111111;
}

.subfilter-btn.active {
  color: #ffffff;
  border-color: #ffffff;
}

.theme-light .subfilter-btn.active {
  color: #111111;
  border-color: #111111;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.view-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.control-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-right: 4px;
  color: #ffffff;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.4);
}

.theme-light .control-label {
  color: #111111;
  text-shadow: none;
}

.view-icon-btn {
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.55);
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.theme-light .view-icon-btn {
  color: rgba(17, 17, 17, 0.35);
}

.view-icon-btn.active {
  color: #ffffff;
}

.theme-light .view-icon-btn.active {
  color: #111111;
}

.filter-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  background: #ffffff;
  color: #111111;
  padding: 8px 18px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.theme-light .filter-toggle-btn {
  background: #111111;
  color: #ffffff;
}

.filter-dropdown {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.theme-light .filter-dropdown {
  border-top-color: #e5e5e5;
}

.filter-count {
  font-size: 12px;
  color: #ffffff;
}

.theme-light .filter-count {
  color: #111111;
}

.sort-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sort-pills button {
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: rgba(0, 0, 0, 0.25);
  color: #ffffff;
  padding: 6px 12px;
  font-size: 11px;
  cursor: pointer;
}

.theme-light .sort-pills button {
  border-color: #cccccc;
  background: #ffffff;
  color: #111111;
}

.sort-pills button.active {
  background: #ffffff;
  color: #111111;
}

.theme-light .sort-pills button.active {
  background: #111111;
  color: #ffffff;
  border-color: #111111;
}

/* Editöryel & Grid Akışları */
.products-flow {
  display: grid;
  gap: 28px 4px;
  padding: 20px 0 0;
}

.products-flow.mode-editorial {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.products-flow.mode-editorial .editorial-card.is-centered {
  grid-column: 1 / -1;
  width: min(62%, 780px);
  margin: 12px auto 24px;
}

.products-flow.mode-editorial .editorial-card.is-half {
  grid-column: span 1;
}

/* Beyaz tema özel düzeni: ilk 2 ürün tam genişlik (boşluksuz), sonrakiler birbirine yakın ortalanmış 2'li */
.products-flow.pantolon-flow {
  gap: 32px 16px;
  padding-top: 0;
}

.products-flow.pantolon-flow .editorial-card.is-hero-pair {
  grid-column: span 1;
}

.products-flow.pantolon-flow .editorial-card.is-hero-pair .card-info {
  padding: 10px 16px 0;
}

.products-flow.pantolon-flow .editorial-card.is-contained-pair {
  grid-column: span 1;
  width: 100%;
  max-width: 540px;
  margin: 0;
}

.products-flow.pantolon-flow .editorial-card.is-contained-pair:nth-child(odd) {
  justify-self: end;
}

.products-flow.pantolon-flow .editorial-card.is-contained-pair:nth-child(even) {
  justify-self: start;
}

.products-flow.mode-grid2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  padding: 20px 16px 0;
  gap: 28px 8px;
}

.products-flow.mode-grid4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 20px 28px 0;
  gap: 28px 12px;
}

/* Kart Tasarımı */
.editorial-card {
  display: flex;
  flex-direction: column;
  will-change: transform;
}

.card-media {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: rgba(242, 242, 242, 0.25);
}

.theme-light .card-media {
  background: #ffffff;
}

.media-link {
  display: block;
  width: 100%;
  height: 100%;
}

.media-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.editorial-card:hover .media-img {
  transform: scale(1.02);
}

.heart-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* Hover'da Açılan Beden Şeridi */
.size-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.94);
  padding: 10px 14px 12px;
  transform: translateY(100%);
  transition: transform 0.22s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.card-media:hover .size-overlay {
  transform: translateY(0);
}

.size-overlay-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #111111;
}

.size-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.size-chip {
  min-width: 32px;
  height: 28px;
  border: 1px solid #d4d4d4;
  background: #ffffff;
  color: #111111;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.size-chip:hover {
  border-color: #111111;
  background: #111111;
  color: #ffffff;
}

/* Alt Bilgi */
.card-info {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px 0;
}

.info-left {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.item-title {
  font-size: 12px;
  font-weight: 500;
  color: #ffffff;
  text-decoration: none;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
}

.theme-light .item-title {
  color: #111111;
  text-shadow: none;
}

.item-title:hover {
  text-decoration: underline;
}

.item-price {
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
}

.theme-light .item-price {
  color: #111111;
  text-shadow: none;
}

.info-right {
  display: flex;
  align-items: center;
  gap: 4px;
}

.variant-thumb {
  width: 24px;
  height: 32px;
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.5);
}

.theme-light .variant-thumb {
  border-color: rgba(17, 17, 17, 0.15);
}

.state-box {
  padding: 80px 20px;
  text-align: center;
  font-size: 15px;
  color: #ffffff;
}

.theme-light .state-box {
  color: #111111;
}

.error-box {
  color: #ffe4e6;
}

.theme-light .error-box {
  color: #b91c1c;
}

.retry-btn {
  margin-top: 12px;
  border: 1px solid #ffffff;
  background: #111111;
  color: #ffffff;
  padding: 10px 20px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.pagination {
  margin-top: 56px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.page-btn {
  border: 1px solid #ffffff;
  background: transparent;
  color: #ffffff;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.theme-light .page-btn {
  border-color: #111111;
  color: #111111;
}

.page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.page-info {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.theme-light .page-info {
  color: #111111;
}

.added-toast {
  position: fixed;
  bottom: 52px;
  left: 50%;
  transform: translateX(-50%);
  background: #111111;
  color: #ffffff;
  padding: 10px 20px;
  font-size: 12px;
  font-weight: 600;
  z-index: 250;
}

@media (max-width: 1024px) {
  .products-flow.mode-grid4 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .products-flow.mode-editorial .editorial-card.is-centered {
    width: 82%;
  }
  .products-flow.pantolon-flow .editorial-card.is-contained-pair {
    max-width: none;
  }
}

@media (max-width: 640px) {
  .editorial-title-wrap {
    padding: 16px 16px 4px;
  }
  .editorial-topbar {
    padding: 10px 16px;
  }
  .products-flow.mode-editorial .editorial-card.is-centered {
    width: 100%;
    margin: 0;
  }
  .products-flow.pantolon-flow .editorial-card.is-contained-pair {
    width: 100%;
    max-width: none;
    padding: 0 12px;
  }
  .products-flow.mode-grid4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 16px 12px 0;
  }
}
</style>
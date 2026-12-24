<script setup lang="ts">
import { useCartStore } from '../stores/cart'

interface CatalogProduct {
  id: string | number
  slug: string
  title: string
  price: number
  category?: string
  description?: string
  images?: string[]
  image?: string
  thumbnail?: string
}
const categoryFallbackImages: Record<string, string[]> = {
  jean: ['/images/latest/latest-06.jpg', '/images/latest/latest-08.jpg', '/images/latest/latest-01.jpg'],
  pantolon: ['/images/latest/latest-10.jpg', '/images/latest/latest-08.jpg', '/images/latest/latest-06.jpg'],
  elbise: ['/images/latest/latest-09.jpg', '/images/latest/latest-06.jpg', '/images/latest/latest-10.jpg'],
  ceket: ['/images/latest/latest-01.jpg', '/images/latest/latest-09.jpg', '/images/latest/latest-08.jpg'],
  triko: ['/images/latest/latest-10.jpg', '/images/latest/latest-09.jpg', '/images/latest/latest-01.jpg'],
  ayakkabi: ['/images/latest/latest-08.jpg', '/images/latest/latest-01.jpg', '/images/latest/latest-06.jpg'],
  aksesuar: ['/images/latest/latest-09.jpg', '/images/latest/latest-10.jpg', '/images/latest/latest-08.jpg']
}

const defaultFallbackImages = [
  '/images/latest/latest-01.jpg',
  '/images/latest/latest-06.jpg',
  '/images/latest/latest-08.jpg',
  '/images/latest/latest-09.jpg',
  '/images/latest/latest-10.jpg'
]

const cartStore = useCartStore()
const { favorites, toggleFavorite } = useUserData()
const route = useRoute()
const isHomePage = computed(() => route.path === '/')
const isCategoryPage = computed(() => route.path.startsWith('/category/'))
const isLightHeader = computed(() => isCategoryPage.value && route.path !== '/category/jean')
const isSolidHeader = computed(() => !isHomePage.value && !isCategoryPage.value)

const isMenuOpen = ref(false)
const isSearchOpen = ref(false)
const showA11yWidget = ref(true)

const activeDrawerTab = ref<'koleksiyon' | 'stradilooks'>('koleksiyon')
const activeSubmenuKey = ref<string | null>(null)
const drawerSearch = ref('')
const overlaySearch = ref('')
const searchInputRef = ref<HTMLInputElement | null>(null)
const recommendedRef = ref<HTMLElement | null>(null)

interface SubMenuItem {
  label: string
  to: string
  badge?: string
  highlight?: boolean
}

interface MenuItem {
  num: string
  key?: string
  label: string
  to: string
  arrow: boolean
  badge?: string
  highlight?: boolean
}

const menuItems: MenuItem[] = [
  { num: '01', label: 'YENİ', to: '/category/ceket', arrow: false },
  { num: '02', label: 'PARTY', to: '/category/elbise', arrow: false },
  { num: '03', key: 'giyim', label: 'GİYİM', to: '/category/giyim', arrow: true },
  { num: '04', key: 'ayakkabi', label: 'AYAKKABI', to: '/category/ayakkabi', arrow: true },
  { num: '05', key: 'aksesuar', label: 'AKSESUAR', to: '/category/aksesuar', arrow: true },
  { num: '06', label: 'ÇANTA', to: '/category/canta', arrow: false },
  { num: '07', label: 'STR TEEN', to: '/category/elbise', arrow: false, badge: 'UPDATED' },
  { num: '08', label: 'CASUAL SPORT', to: '/category/triko', arrow: false },
  { num: '09', label: 'ÖZEL FİYATLAR', to: '/campaigns', arrow: false, highlight: true },
  { num: '10', label: 'HEDİYE KARTI', to: '/campaigns', arrow: false }
]

const subMenus: Record<string, SubMenuItem[]> = {
  giyim: [
    { label: 'JEAN', to: '/category/jean' },
    { label: 'PANTOLON', to: '/category/pantolon' },
    { label: 'CEKETLER VE TRENÇKOTLAR', to: '/category/ceket' },
    { label: 'KABAN', to: '/category/kaban' },
    { label: 'SUNİ KÜRK', to: '/category/suni-kurk' },
    { label: 'KAZAK VE HIRKA', to: '/category/kazak-hirka' },
    { label: 'TRİKO', to: '/category/triko' },
    { label: 'SWEATSHİRT', to: '/category/sweatshirt' },
    { label: 'ELBİSE', to: '/category/elbise' },
    { label: 'TOP VE BODY', to: '/category/top-body' },
    { label: 'TİŞÖRT', to: '/category/tisort' },
    { label: 'GÖMLEK VE BLUZ', to: '/category/gomlek' },
    { label: 'ETEK', to: '/category/etek' },
    { label: 'ŞORT VE BERMUDA', to: '/category/sort-bermuda' },
    { label: 'PARTY', to: '/category/party' },
    { label: 'BASİCS', to: '/category/basics' },
    { label: 'İKİLİ TAKIMLAR', to: '/category/ikili-takimlar' },
    { label: 'TÜMÜNÜ GÖR', to: '/category/giyim' },
    { label: 'ÖZEL FİYATLAR', to: '/campaigns', highlight: true }
  ],
  ayakkabi: [
    { label: 'TÜMÜ', to: '/category/ayakkabi' },
    { label: 'YENİ', to: '/category/ayakkabi-yeni' },
    { label: 'ÇİZME | BOT', to: '/category/cizme-bot' },
    { label: 'TOPUKLU AYAKKABI', to: '/category/topuklu-ayakkabi' },
    { label: 'DÜZ AYAKKABI', to: '/category/duz-ayakkabi' },
    { label: 'BABET', to: '/category/babet' },
    { label: 'MAKOSEN', to: '/category/makosen' },
    { label: 'SPOR AYAKKABI', to: '/category/spor-ayakkabi' },
    { label: 'SANDALET', to: '/category/sandalet' },
    { label: 'DERİ', to: '/category/deri-ayakkabi' },
    { label: 'PARTY', to: '/category/party-ayakkabi' },
    { label: 'HOLIDAY SHOES GUIDE', to: '/category/holiday-shoes-guide', badge: 'NEW' },
    { label: 'EVERYDAY SHOES', to: '/category/everyday-shoes' },
    { label: 'THE BOOT GUIDE', to: '/category/the-boot-guide' },
    { label: 'ÖZEL FİYATLAR', to: '/campaigns', highlight: true }
  ],
  aksesuar: [
    { label: 'TÜMÜ', to: '/category/aksesuar' },
    { label: 'HEDİYE REHBERİ 🎁', to: '/campaigns' },
    { label: 'KIŞ AKSESUARLARI', to: '/category/kis-aksesuarlari' },
    { label: 'PARTY', to: '/category/party-aksesuar' },
    { label: 'ÇANTA', to: '/category/canta' },
    { label: 'CÜZDAN', to: '/category/cuzdan' },
    { label: 'BİJUTERİ', to: '/category/bijuteri' },
    { label: 'BALAKLAVALAR | ATKILAR', to: '/category/balaklava-atki' },
    { label: 'KEMER', to: '/category/kemer' },
    { label: 'ŞAPKA VE BERE', to: '/category/sapka-bere' },
    { label: 'SAÇ AKSESUARI', to: '/category/sac-aksesuari' },
    { label: 'GÜNEŞ GÖZLÜĞÜ', to: '/category/gunes-gozlugu' },
    { label: 'PARFÜM', to: '/category/parfum' }
  ]
}

const currentSubMenu = computed(() => {
  if (!activeSubmenuKey.value) return []
  return subMenus[activeSubmenuKey.value] ?? []
})

function closeMenu() {
  isMenuOpen.value = false
  activeSubmenuKey.value = null
}

function handleMenuItemClick(item: MenuItem, e: MouseEvent) {
  if (item.key && subMenus[item.key]) {
    e.preventDefault()
    activeSubmenuKey.value = activeSubmenuKey.value === item.key ? null : item.key
    return
  }
  closeMenu()
}

const { fetchProducts } = useProducts()
const allProducts = ref<CatalogProduct[]>([])
const isCatalogLoading = ref(false)

async function ensureCatalogLoaded() {
  if (allProducts.value.length > 0 || isCatalogLoading.value) return
  isCatalogLoading.value = true
  try {
    const res: unknown = await fetchProducts({ limit: 200 })
    if (Array.isArray(res)) {
      allProducts.value = res as CatalogProduct[]
    } else if (res && typeof res === 'object') {
      const record = res as Record<string, unknown>
      if (Array.isArray(record.products)) {
        allProducts.value = record.products as CatalogProduct[]
      } else if (Array.isArray(record.data)) {
        allProducts.value = record.data as CatalogProduct[]
      } else {
        allProducts.value = []
      }
    } else {
      allProducts.value = []
    }
  } catch {
    allProducts.value = []
  } finally {
    isCatalogLoading.value = false
  }
}

function formatPrice(price: number): string {
  return `${price.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL`
}

function getProductImage(product: CatalogProduct): string {
  const candidates = [
    ...(Array.isArray(product.images) ? product.images : []),
    product.image,
    product.thumbnail
  ].filter((src): src is string => typeof src === 'string' && src.trim().length > 0)

  const firstCandidate = candidates[0]
  if (firstCandidate) {
    return firstCandidate
  }

  const key = (product.category ?? '').toLowerCase()
  const matchedCategory = Object.keys(categoryFallbackImages).find((k) => key.includes(k))
  const pool: string[] =
    (matchedCategory ? categoryFallbackImages[matchedCategory] : undefined) ??
    defaultFallbackImages

  const numericId = Number(String(product.id).replace(/\D/g, '')) || 0
  return pool[numericId % pool.length] ?? '/images/latest/latest-01.jpg'
}

function isFavorited(productId: string | number): boolean {
  return favorites.value.includes(String(productId))
}

const filteredProducts = computed(() => {
  const q = overlaySearch.value.trim().toLowerCase()
  if (!q) {
    return allProducts.value.slice(0, 16)
  }
  return allProducts.value.filter((p: CatalogProduct) => {
    const haystack = `${p.title} ${p.category ?? ''} ${p.slug} ${p.description ?? ''}`.toLowerCase()
    return haystack.includes(q)
  })
})

function openSearchOverlay() {
  closeMenu()
  isSearchOpen.value = true
  void ensureCatalogLoaded()
  nextTick(() => {
    searchInputRef.value?.focus()
  })
}

function closeSearchOverlay() {
  isSearchOpen.value = false
}

function scrollRecommendedRight() {
  if (!recommendedRef.value) return
  recommendedRef.value.scrollBy({ left: 360, behavior: 'smooth' })
}

async function handleOverlaySearch() {
  const q = overlaySearch.value.trim()
  isSearchOpen.value = false
  if (q) {
    await navigateTo({ path: '/search', query: { q } })
  } else {
    await navigateTo('/search')
  }
}

async function handleDrawerSearch() {
  const q = drawerSearch.value.trim()
  closeMenu()
  if (q) {
    await navigateTo({ path: '/search', query: { q } })
    drawerSearch.value = ''
  } else {
    await navigateTo('/search')
  }
}
</script>

<template>
  <div class="layout-default">
    <!-- Ana sayfa ve /category/jean sayfasında şeffaf + beyaz; diğer kategori sayfalarında şeffaf + siyah; diğer sayfalarda beyaz zemin + siyah header -->
    <header class="site-header" :class="{ 'is-solid': isSolidHeader, 'is-light': isLightHeader }">
      <div class="header-left">
        <button class="menu-btn" aria-label="Menü" @click="isMenuOpen = true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <NuxtLink to="/" class="header-logo">
          <svg class="header-emblem" viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="50" y1="10" x2="50" y2="150" />
            <circle cx="50" cy="80" r="36" />
            <path d="M50 10 C70 28, 66 56, 46 72 C28 86, 28 110, 50 110 C64 110, 68 96, 56 88" />
          </svg>
          <span class="logo-text">STRADIVARIUS</span>
        </NuxtLink>
      </div>

      <div class="header-right">
        <button type="button" class="search-box" @click="openSearchOverlay">
          <span>Ne aramak istersin?</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.5" y2="16.5" />
          </svg>
        </button>

        <NuxtLink to="/account" class="icon-btn" aria-label="Hesabım">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
          </svg>
        </NuxtLink>

        <NuxtLink to="/account/favorites" class="icon-btn" aria-label="Favoriler">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
          </svg>
          <span v-if="favorites.length > 0" class="icon-inner-count is-heart">
            {{ favorites.length }}
          </span>
        </NuxtLink>

        <NuxtLink to="/cart" class="icon-btn" aria-label="Sepet">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="M6 8h12l-1 12H7L6 8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span v-if="cartStore.totalItems > 0" class="icon-inner-count is-bag">
            {{ cartStore.totalItems }}
          </span>
        </NuxtLink>
      </div>
    </header>

    <!-- Üstten Açılan Tam Genişlik Arama Paneli (Search Overlay) -->
    <div v-if="isSearchOpen" class="search-overlay-backdrop" @click="closeSearchOverlay">
      <div class="search-overlay-panel" @click.stop>
        <div class="search-overlay-top">
          <button class="overlay-back-btn" aria-label="Geri" @click="closeSearchOverlay">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="11 18 5 12 11 6" />
            </svg>
          </button>

          <form class="overlay-input-wrap" @submit.prevent="handleOverlaySearch">
            <input
              ref="searchInputRef"
              v-model="overlaySearch"
              type="text"
              placeholder="Ne aramak istersin?"
              class="overlay-input"
            />
          </form>

          <div class="overlay-right-icons">
            <NuxtLink to="/account" class="overlay-icon-btn" aria-label="Hesabım" @click="closeSearchOverlay">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </NuxtLink>
            <NuxtLink to="/account/favorites" class="overlay-icon-btn" aria-label="Favoriler" @click="closeSearchOverlay">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
              </svg>
              <span v-if="favorites.length > 0" class="icon-inner-count is-heart">
                {{ favorites.length }}
              </span>
            </NuxtLink>
            <NuxtLink to="/cart" class="overlay-icon-btn" aria-label="Sepet" @click="closeSearchOverlay">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                <path d="M6 8h12l-1 12H7L6 8z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span v-if="cartStore.totalItems > 0" class="icon-inner-count is-bag">
                {{ cartStore.totalItems }}
              </span>
            </NuxtLink>
          </div>
        </div>

        <div class="recommended-section">
          <h3 class="recommended-title">
            {{ overlaySearch.trim() ? `ARAMA SONUÇLARI (${filteredProducts.length})` : 'SENİN İÇİN ÖNERİLENLER' }}
          </h3>

          <p v-if="isCatalogLoading" class="recommended-empty">Ürünler yükleniyor...</p>
          <p v-else-if="filteredProducts.length === 0" class="recommended-empty">
            "{{ overlaySearch.trim() }}" için ürün bulunamadı. Enter ile tüm arama sayfasına gidebilirsin.
          </p>

          <div v-else class="recommended-carousel-wrap">
            <div ref="recommendedRef" class="recommended-carousel">
              <NuxtLink
                v-for="item in filteredProducts"
                :key="item.id"
                :to="`/product/${item.slug}`"
                class="recommended-card"
                @click="closeSearchOverlay"
              >
                <div class="recommended-image-wrap">
                  <img :src="getProductImage(item)" :alt="item.title" class="recommended-image" />
                  <button
                    type="button"
                    class="recommended-heart"
                    :class="{ 'is-active': isFavorited(item.id) }"
                    aria-label="Favorilere ekle"
                    @click.prevent.stop="toggleFavorite(String(item.id))"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      :fill="isFavorited(item.id) ? 'currentColor' : 'none'"
                      stroke="currentColor"
                      stroke-width="1.5"
                    >
                      <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
                    </svg>
                  </button>
                </div>
                <p class="recommended-name">{{ item.title }}</p>
                <p class="recommended-price">{{ formatPrice(item.price) }}</p>
              </NuxtLink>
            </div>

            <button
              v-if="filteredProducts.length > 4"
              type="button"
              class="recommended-next-btn"
              aria-label="Sağa kaydır"
              @click="scrollRecommendedRight"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 6 15 12 9 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Orijinal Stradivarius Sol Menü + Sağa Açılan Alt Menü Paneli -->
    <div v-if="isMenuOpen" class="drawer-backdrop" @click="closeMenu">
      <div class="drawer-wrapper" @click.stop>
        <!-- 1. Sol Ana Menü Çekmecesi -->
        <aside class="menu-drawer">
          <div class="drawer-header">
            <button class="drawer-close-btn" aria-label="Menüyü kapat" @click="closeMenu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <line x1="4" y1="4" x2="20" y2="20" />
                <line x1="20" y1="4" x2="4" y2="20" />
              </svg>
            </button>

            <form class="drawer-search-form" @submit.prevent="handleDrawerSearch">
              <input
                v-model="drawerSearch"
                type="text"
                placeholder="Ara"
                class="drawer-search-input"
                @focus="openSearchOverlay"
              />
              <button type="submit" class="drawer-search-submit" aria-label="Ara">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="20" y1="20" x2="16.4" y2="16.4" />
                </svg>
              </button>
            </form>
          </div>

          <div class="drawer-tabs">
            <button
              class="drawer-tab"
              :class="{ active: activeDrawerTab === 'koleksiyon' }"
              @click="activeDrawerTab = 'koleksiyon'"
            >
              KOLEKSİYON
            </button>
            <button
              class="drawer-tab"
              :class="{ active: activeDrawerTab === 'stradilooks' }"
              @click="activeDrawerTab = 'stradilooks'; activeSubmenuKey = null"
            >
              #STRADILOOKS
            </button>
          </div>

          <div class="drawer-scroll-body">
            <nav v-if="activeDrawerTab === 'koleksiyon'" class="drawer-list">
              <NuxtLink
                v-for="item in menuItems"
                :key="item.num"
                :to="item.to"
                class="drawer-list-item"
                :class="{
                  'is-highlight': item.highlight,
                  'is-active': item.key && activeSubmenuKey === item.key
                }"
                @mouseenter="item.key ? (activeSubmenuKey = item.key) : null"
                @click="(e: MouseEvent) => handleMenuItemClick(item, e)"
              >
                <span class="item-left">
                  <span class="item-num">{{ item.num }}</span>
                  <span class="item-label">{{ item.label }}</span>
                  <span v-if="item.badge" class="item-badge">{{ item.badge }}</span>
                </span>
                <svg
                  v-if="item.arrow"
                  class="item-arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="9 5 16 12 9 19" />
                </svg>
              </NuxtLink>
            </nav>

            <div v-else class="drawer-stradilooks" @click="closeMenu">
              <p class="stradilooks-drawer-text">
                En iyi kıyafetinle bize ilham ver! Stradivarius stillerini #stradilooks etiketiyle keşfet.
              </p>
              <NuxtLink to="/campaigns" class="stradilooks-drawer-link">
                TÜM LOOKLARI KEŞFET
              </NuxtLink>
            </div>
          </div>
        </aside>

        <!-- 2. Sağ Alt Menü Paneli (GİYİM / AYAKKABI / AKSESUAR) -->
        <aside v-if="activeSubmenuKey && currentSubMenu.length" class="submenu-drawer">
          <div class="submenu-scroll-body">
            <nav class="submenu-list">
              <NuxtLink
                v-for="sub in currentSubMenu"
                :key="sub.label"
                :to="sub.to"
                class="submenu-item"
                :class="{ 'is-highlight': sub.highlight }"
                @click="closeMenu"
              >
                <span class="submenu-label">{{ sub.label }}</span>
                <span v-if="sub.badge" class="item-badge">{{ sub.badge }}</span>
              </NuxtLink>
            </nav>
          </div>
        </aside>
      </div>
    </div>

    <main class="site-main">
      <slot />
    </main>

    <!-- Sabit Sağ Alt Erişilebilirlik Butonu -->
    <div v-if="showA11yWidget" class="a11y-widget" aria-label="Erişilebilirlik">
      <button class="a11y-icon-btn" title="Erişilebilirlik Menüsü">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="4.2" r="1.8" fill="currentColor" stroke="none" />
          <path d="M5.5 8.8c2.2 1 4.2 1.2 6.5 1.2s4.3-.2 6.5-1.2" />
          <line x1="12" y1="10" x2="12" y2="14.2" />
          <path d="M12 14.2L8.8 19.8" />
          <path d="M12 14.2l3.2 5.6" />
        </svg>
      </button>
      <span class="a11y-divider" />
      <button class="a11y-close-btn" aria-label="Kapat" @click="showA11yWidget = false">
        X
      </button>
    </div>

    <!-- Alt Kayan Kargo Bandı (Marquee) -->
    <div class="marquee-bar">
      <div class="marquee-track">
        <span>2599 TL ve üzeri siparişlerde ücretsiz kargo **</span>
        <span>•</span>
        <span>Mağazaya ücretsiz kargo</span>
        <span>•</span>
        <span>2599 TL ve üzeri siparişlerde ücretsiz kargo **</span>
        <span>•</span>
        <span>Mağazaya ücretsiz kargo</span>
        <span>•</span>
        <span>2599 TL ve üzeri siparişlerde ücretsiz kargo **</span>
        <span>•</span>
        <span>Mağazaya ücretsiz kargo</span>
      </div>
    </div>

    <!-- Siyah Büyük Footer -->
    <footer class="site-footer">
      <div class="footer-info-block">
        <div class="footer-weekly">
          <h3 class="footer-sub-heading">WEEKLY NEWS</h3>
          <NuxtLink to="/campaigns" class="footer-underlined">KEŞFET</NuxtLink>
        </div>

        <div class="footer-legal-note">
          <h3 class="footer-sub-heading">YASAL METİN</h3>
          <p>**2599 TL'den itibaren ücretsiz kargo sadece hiçbir indirimin uygulanmadığı yeni koleksiyon ürünlerinde geçerlidir.</p>
        </div>
      </div>

      <div class="footer-top-line" />

      <div class="footer-seo-block">
        <h3 class="footer-seo-heading">ÇEVRİMİÇİ KADIN GİYİM MAĞAZASI</h3>
        <p class="footer-seo-text">
          <strong>Stradivarius</strong>'taki en son modayı keşfedin. En sevdiğiniz, zarif
          <NuxtLink to="/category/elbise">elbiselerinizi</NuxtLink>,
          <NuxtLink to="/category/pantolon">pantolon</NuxtLink>, rahat
          <NuxtLink to="/category/pantolon">kot pantolon</NuxtLink> ve modern
          <NuxtLink to="/category/ayakkabi">ayakkabılar</NuxtLink>. Stil ve konforu bir araya getiren moda koleksiyonlarımızla gardırobunuzu yenileyin.
        </p>
      </div>

      <nav class="footer-menu-row">
        <NuxtLink to="/faq">YARDIM</NuxtLink>
        <NuxtLink to="/about">HAKKIMIZDA</NuxtLink>
        <NuxtLink to="/campaigns">HEDİYE KARTI</NuxtLink>
        <NuxtLink to="/contact">BİZİ TAKİP ET</NuxtLink>
        <NuxtLink to="/about">UYGULAMAMIZ</NuxtLink>
        <NuxtLink to="/terms">YASAL</NuxtLink>
        <NuxtLink to="/search">SİTEMAP</NuxtLink>
        <span>TURKEY | TÜRKÇE</span>
      </nav>

      <div class="footer-giant-brand">
        <svg class="brand-emblem" viewBox="0 0 120 180" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M64 14C78 14 82 36 68 58C54 80 30 92 30 116C30 134 45 148 64 148C83 148 96 134 96 116C96 98 83 84 66 84C51 84 42 94 42 106C42 117 50 125 60 125C68 125 74 119 74 111C74 103 68 98 61 98" />
          <path d="M64 14L64 170" />
        </svg>
        <span class="giant-word">STRADIVARIUS</span>
      </div>

      <div class="footer-bottom-copy">
        <p class="footer-copy">© 2026 Stradivarius</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Ana sayfa ve kategori sayfalarında şeffaf, beyaz yazı ve ikonlu üst menü */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 28px;
  z-index: 100;
  background: transparent;
  color: #ffffff;
}

/* Diğer sayfalarda beyaz zemin + siyah yazı header */
.site-header.is-solid {
  background: #ffffff;
  color: #111111;
  border-bottom: 1px solid #ececec;
}

.site-header.is-solid .menu-btn {
  border-color: #111111;
  color: #111111;
}

.site-header.is-solid .header-logo,
.site-header.is-solid .icon-btn {
  color: #111111;
}

.site-header.is-solid .search-box {
  background: #f4f4f4;
  color: #111111;
}

/* Jean dışındaki tüm kategori sayfalarında şeffaf + siyah yazı/ikon header */
.site-header.is-light {
  background: transparent;
  color: #111111;
}

.site-header.is-light .menu-btn {
  border-color: #111111;
  color: #111111;
}

.site-header.is-light .header-logo,
.site-header.is-light .icon-btn {
  color: #111111;
}

.site-header.is-light .search-box {
  background: rgba(0, 0, 0, 0.06);
  color: #111111;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.menu-btn {
  width: 34px;
  height: 34px;
  border: 1px solid rgba(255, 255, 255, 0.75);
  background: transparent;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 22px;
  letter-spacing: 0.08em;
  color: #ffffff;
}

.header-emblem {
  width: 18px;
  height: 28px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.search-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 7px 14px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(8px);
  border: none;
  font-size: 12px;
  color: #ffffff;
  min-width: 185px;
  cursor: pointer;
}

.icon-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

/* Kalp ve Sepet ikonlarının tam ortasındaki sayı */
.icon-inner-count {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 9px;
  font-weight: 700;
  line-height: 1;
  color: currentColor;
  pointer-events: none;
}

.icon-inner-count.is-heart {
  top: 7px;
}

.icon-inner-count.is-bag {
  top: 10px;
}

/* Tam Genişlik Üstten Açılan Arama Paneli (Search Overlay) */
.search-overlay-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 300;
}

.search-overlay-panel {
  width: 100%;
  background: #ffffff;
  color: #111111;
  padding: 20px 36px 36px;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.search-overlay-top {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 32px;
}

.overlay-back-btn {
  border: none;
  background: transparent;
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 6px;
}

.overlay-input-wrap {
  flex: 1;
}

.overlay-input {
  width: 100%;
  border: none;
  background: #f5f5f5;
  padding: 12px 16px;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 13px;
  color: #111111;
  outline: none;
}

.overlay-input::placeholder {
  color: #8c8c8c;
}

.overlay-right-icons {
  display: flex;
  align-items: center;
  gap: 16px;
}

.overlay-icon-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #111111;
}

.recommended-section {
  padding-left: 56px;
}

.recommended-title {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #111111;
  margin-bottom: 16px;
}

.recommended-empty {
  font-size: 13px;
  color: #555555;
  padding: 12px 0;
}

.recommended-carousel-wrap {
  position: relative;
}

.recommended-carousel {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-right: 40px;
}

.recommended-carousel::-webkit-scrollbar {
  display: none;
}

.recommended-card {
  flex: 0 0 132px;
  text-decoration: none;
  color: #111111;
}

.recommended-image-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: #f0f0f0;
  margin-bottom: 8px;
}

.recommended-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.recommended-heart {
  position: absolute;
  top: 8px;
  right: 8px;
  border: none;
  background: transparent;
  padding: 0;
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.recommended-heart.is-active {
  color: #e60023;
}

.recommended-name {
  font-size: 11px;
  font-weight: 500;
  color: #111111;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 2px;
}

.recommended-price {
  font-size: 11px;
  font-weight: 700;
  color: #111111;
}

.recommended-next-btn {
  position: absolute;
  right: 6px;
  top: 40%;
  transform: translateY(-50%);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid #e5e5e5;
  background: #ffffff;
  color: #111111;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.14);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* Sol Çekmece + Sağa Açılan Alt Menü */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 200;
}

.drawer-wrapper {
  display: flex;
  height: 100%;
  width: fit-content;
  max-width: 100vw;
}

.menu-drawer {
  width: 520px;
  max-width: 96vw;
  height: 100%;
  background: #ffffff;
  color: #111111;
  display: flex;
  flex-direction: column;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  border-right: 1px solid #ececec;
}

.submenu-drawer {
  width: 360px;
  max-width: 85vw;
  height: 100%;
  background: #ffffff;
  color: #111111;
  display: flex;
  flex-direction: column;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.submenu-scroll-body {
  flex: 1;
  overflow-y: auto;
  padding: 28px 36px 40px;
  scrollbar-width: thin;
  scrollbar-color: #d9d9d9 transparent;
}

.submenu-scroll-body::-webkit-scrollbar {
  width: 6px;
}

.submenu-scroll-body::-webkit-scrollbar-thumb {
  background: #d9d9d9;
  border-radius: 999px;
}

.submenu-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.submenu-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #111111;
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.02em;
  width: fit-content;
}

.submenu-item:hover .submenu-label {
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1.5px;
}

.submenu-item.is-highlight {
  color: #e60023;
}

/* Üst Arama Alanı */
.drawer-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 28px 34px 20px;
}

.drawer-close-btn {
  border: none;
  background: transparent;
  color: #111111;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
}

.drawer-search-form {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #767676;
  padding-bottom: 8px;
}

.drawer-search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  color: #111111;
}

.drawer-search-input::placeholder {
  color: #6f6f6f;
}

.drawer-search-submit {
  border: none;
  background: transparent;
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0 2px;
}

/* Sekmeler: KOLEKSİYON | #STRADILOOKS */
.drawer-tabs {
  display: flex;
  align-items: center;
  gap: 26px;
  padding: 6px 34px 20px;
}

.drawer-tab {
  border: none;
  background: transparent;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #111111;
  padding: 0 0 4px;
  cursor: pointer;
  border-bottom: 2px solid transparent;
}

.drawer-tab.active {
  border-bottom-color: #111111;
}

/* Kaydırılabilir Liste */
.drawer-scroll-body {
  flex: 1;
  overflow-y: auto;
  padding: 0 34px 36px;
  scrollbar-width: thin;
  scrollbar-color: #d9d9d9 transparent;
}

.drawer-scroll-body::-webkit-scrollbar {
  width: 6px;
}

.drawer-scroll-body::-webkit-scrollbar-thumb {
  background: #d9d9d9;
  border-radius: 999px;
}

.drawer-list {
  display: flex;
  flex-direction: column;
}

.drawer-list-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 6px;
  border-bottom: 1px solid #ececec;
  color: #111111;
  text-decoration: none;
}

.drawer-list-item:hover .item-label,
.drawer-list-item.is-active .item-label {
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1.5px;
}

.drawer-list-item.is-highlight {
  color: #e60023;
}

.item-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.item-num {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.02em;
  min-width: 18px;
}

.item-label {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.item-badge {
  background: #000000;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 3px 6px;
  line-height: 1;
}

.item-arrow {
  color: #111111;
  flex-shrink: 0;
}

.drawer-stradilooks {
  padding: 18px 4px;
}

.stradilooks-drawer-text {
  font-size: 14px;
  color: #333333;
  line-height: 1.5;
  margin-bottom: 16px;
}

.stradilooks-drawer-link {
  font-size: 13px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
  color: #111111;
}

/* Sabit Sağ Alt Erişilebilirlik Butonu */
.a11y-widget {
  position: fixed;
  right: 18px;
  bottom: 60px;
  background: #ffffff;
  color: #111111;
  border-radius: 999px;
  box-shadow: 0 3px 16px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  z-index: 120;
}

.a11y-icon-btn,
.a11y-close-btn {
  border: none;
  background: transparent;
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  font-weight: 800;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  cursor: pointer;
}

.a11y-divider {
  width: 1px;
  height: 20px;
  background: #cfcfcf;
}

/* Kayan Kargo Bandı */
.marquee-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  border-top: 1px solid #e5e5e5;
  overflow: hidden;
  white-space: nowrap;
  z-index: 90;
  padding: 8px 0;
  font-size: 11px;
  letter-spacing: 0.04em;
  color: #111111;
}

.marquee-track {
  display: inline-flex;
  gap: 28px;
  animation: scroll-left 28s linear infinite;
}

@keyframes scroll-left {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* Siyah Footer */
.site-footer {
  background: #000000;
  color: #ffffff;
  padding: 24px 0 44px;
  font-family: 'Helvetica Neue', Arial, sans-serif;
}

.footer-info-block {
  max-width: 1120px;
  margin: 0 auto 36px;
  padding: 0 28px;
}

.footer-weekly {
  margin-bottom: 32px;
}

.footer-sub-heading {
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin-bottom: 12px;
  color: #ffffff;
}

.footer-underlined {
  font-size: 12px;
  letter-spacing: 0.08em;
  text-decoration: underline;
  text-underline-offset: 4px;
  color: #ffffff;
}

.footer-legal-note p {
  font-size: 12px;
  color: #e5e5e5;
  line-height: 1.5;
}

.footer-top-line {
  width: 100%;
  border-top: 1px solid rgba(255, 255, 255, 0.55);
  margin-bottom: 36px;
}

.footer-seo-block {
  max-width: 1120px;
  margin: 0 auto 44px;
  padding: 0 28px;
}

.footer-seo-heading {
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.03em;
  margin-bottom: 14px;
  color: #ffffff;
}

.footer-seo-text {
  font-size: 13px;
  color: #e5e5e5;
  line-height: 1.6;
}

.footer-seo-text strong {
  font-weight: 700;
  color: #ffffff;
}

.footer-seo-text a {
  text-decoration: underline;
  text-underline-offset: 3px;
  color: #ffffff;
}

.footer-menu-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.35);
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  padding: 18px 36px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: #ffffff;
}

.footer-menu-row a {
  color: #ffffff;
  text-decoration: none;
}

.footer-menu-row a:hover {
  text-decoration: underline;
}

.footer-giant-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 1.8vw, 24px);
  padding: 40px 20px 32px;
  width: 100%;
  overflow: hidden;
}

.brand-emblem {
  width: clamp(58px, 8.2vw, 130px);
  height: auto;
  color: #ffffff;
  flex-shrink: 0;
}

.giant-word {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(48px, 11.6vw, 185px);
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 0.9;
  color: #ffffff;
  white-space: nowrap;
}

.footer-bottom-copy {
  width: 100%;
  border-top: 1px solid rgba(255, 255, 255, 0.55);
  padding: 16px 0 8px;
}

.footer-copy {
  text-align: center;
  font-size: 11px;
  color: #ffffff;
}

@media (max-width: 768px) {
  .search-box {
    display: none;
  }
  .search-overlay-panel {
    padding: 16px 18px 28px;
  }
  .recommended-section {
    padding-left: 0;
  }
  .drawer-header,
  .drawer-tabs,
  .drawer-scroll-body {
    padding-left: 20px;
    padding-right: 20px;
  }
  .submenu-drawer {
    position: fixed;
    inset: 0;
    width: 100vw;
    max-width: 100vw;
    z-index: 210;
  }
}
</style>